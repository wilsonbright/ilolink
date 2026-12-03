import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { isAnonymousDiscovery, needsSessionUpgrade } from "@/mcp-worker/src/discovery-gate";
import { AI_CATALOG, SERVER_CARD, MCP_SHORT_DESCRIPTION } from "@/lib/mcp/server-card";
import { CLIENTS, INSTALL_LINKS, mcpMarkdown, CONNECTOR_URL } from "@/lib/mcp/clients";
import { llmsTxt, llmsFullTxt } from "@/lib/mcp/llms";
import { AGENT_SKILLS } from "@/lib/mcp/agent-skills.generated";
import { GET as aiCatalogGET } from "@/app/.well-known/ai-catalog.json/route";
import { GET as skillsIndexGET } from "@/app/.well-known/agent-skills/index.json/route";

// id null = a notification (no id member at all).
const rpc = (method: string, id: number | null = 1) =>
  id === null ? { jsonrpc: "2.0", method } : { jsonrpc: "2.0", id, method };

// Anonymous requests may only discover the server, never act on a teamspace.
describe("anonymous discovery gate", () => {
  it("lets initialize, ping, tools/list and client notifications through", () => {
    expect(isAnonymousDiscovery(rpc("initialize"))).toBe(true);
    expect(isAnonymousDiscovery(rpc("tools/list"))).toBe(true);
    expect(isAnonymousDiscovery(rpc("ping"))).toBe(true);
    expect(isAnonymousDiscovery(rpc("notifications/initialized", null))).toBe(true);
  });

  it("refuses tool calls and everything else", () => {
    expect(isAnonymousDiscovery(rpc("tools/call"))).toBe(false);
    expect(isAnonymousDiscovery(rpc("resources/read"))).toBe(false);
    expect(isAnonymousDiscovery(rpc("prompts/get"))).toBe(false);
    // A "notification" carrying an id is a request in disguise.
    expect(isAnonymousDiscovery(rpc("notifications/initialized", 9))).toBe(false);
  });

  it("refuses a batch that smuggles a tool call next to a tools/list", () => {
    expect(isAnonymousDiscovery([rpc("tools/list", 1), rpc("tools/call", 2)])).toBe(false);
    expect(isAnonymousDiscovery([rpc("tools/list", 1), rpc("ping", 2)])).toBe(true);
  });

  it("refuses malformed bodies", () => {
    for (const body of [null, undefined, "tools/list", 42, [], [null], { id: 1 }]) {
      expect(isAnonymousDiscovery(body)).toBe(false);
    }
  });
});

// After signing in mid-session, a client retries with a token but no session id.
describe("session upgrade", () => {
  it("applies to a signed-in non-initialize POST without a session", () => {
    expect(needsSessionUpgrade("POST", null, rpc("tools/call"))).toBe(true);
    expect(needsSessionUpgrade("POST", null, [rpc("tools/list", 1), rpc("tools/call", 2)])).toBe(true);
  });

  it("leaves initialize, existing sessions and other methods alone", () => {
    expect(needsSessionUpgrade("POST", null, rpc("initialize"))).toBe(false);
    expect(needsSessionUpgrade("POST", "abc", rpc("tools/call"))).toBe(false);
    expect(needsSessionUpgrade("GET", null, rpc("tools/call"))).toBe(false);
    expect(needsSessionUpgrade("POST", null, null)).toBe(false);
  });
});

describe("server card and AI catalog (SEP-2127)", () => {
  it("has the schema's required fields and a valid name", () => {
    expect(SERVER_CARD.$schema).toBe(
      "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    );
    expect(SERVER_CARD.name).toMatch(/^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/);
    expect(SERVER_CARD.version).toBeTruthy();
    expect(SERVER_CARD.description).toBe(MCP_SHORT_DESCRIPTION);
    expect(MCP_SHORT_DESCRIPTION.length).toBeLessThanOrEqual(100);
    expect(SERVER_CARD.remotes[0]).toMatchObject({ type: "streamable-http", url: CONNECTOR_URL });
  });

  it("points the catalog at the card's reserved location", async () => {
    expect(AI_CATALOG.entries[0].url).toBe(`${CONNECTOR_URL}/server-card`);
    const res = aiCatalogGET();
    expect(res.headers.get("content-type")).toBe("application/ai-catalog+json");
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    const body = await res.json();
    expect(body.entries[0].type).toBe("application/mcp-server-card+json");
  });
});

describe("client guides and install links", () => {
  it("covers every client the page promises", () => {
    const ids = CLIENTS.map((c) => c.id);
    for (const id of ["claude", "claude-code", "chatgpt", "cursor", "vscode", "codex", "gemini-cli"]) {
      expect(ids).toContain(id);
    }
  });

  it("builds a Cursor deeplink whose config decodes to the connector URL", () => {
    const u = new URL(INSTALL_LINKS.cursor);
    expect(u.protocol).toBe("cursor:");
    expect(u.searchParams.get("name")).toBe("ilolink");
    const config = JSON.parse(atob(u.searchParams.get("config") ?? ""));
    expect(config).toEqual({ url: CONNECTOR_URL });
  });

  it("builds a VS Code install link with an http server config", () => {
    expect(INSTALL_LINKS.vscode.startsWith("vscode:mcp/install?")).toBe(true);
    const json = decodeURIComponent(INSTALL_LINKS.vscode.slice("vscode:mcp/install?".length));
    expect(JSON.parse(json)).toEqual({ name: "ilolink", type: "http", url: CONNECTOR_URL });
  });

  it("never follows the connector URL with a full stop", () => {
    // A copied trailing dot once cost a user four failed connects (/mcp.).
    for (const text of [mcpMarkdown(), llmsTxt(), llmsFullTxt()]) {
      expect(text).not.toContain(`${CONNECTOR_URL}.`);
    }
  });

  it("puts the connector URL and every client in the Markdown versions", () => {
    const md = mcpMarkdown();
    for (const c of CLIENTS) expect(md).toContain(`### ${c.name}`);
    expect(llmsTxt()).toContain(CONNECTOR_URL);
    expect(llmsFullTxt()).toContain("## Tools");
  });
});

describe("agent skills index", () => {
  it("is in sync with skills/*/SKILL.md (run scripts/gen-agent-skills.mjs)", () => {
    expect(AGENT_SKILLS.length).toBeGreaterThan(0);
    for (const s of AGENT_SKILLS) {
      const text = readFileSync(`skills/${s.name}/SKILL.md`, "utf8");
      expect(s.text).toBe(text);
      expect(s.digest).toBe("sha256:" + createHash("sha256").update(text, "utf8").digest("hex"));
    }
  });

  it("serves the discovery 0.2.0 index shape", async () => {
    const body = await skillsIndexGET().json();
    expect(body.$schema).toBe("https://schemas.agentskills.io/discovery/0.2.0/schema.json");
    expect(body.skills[0]).toMatchObject({
      type: "skill-md",
      url: `/.well-known/agent-skills/${AGENT_SKILLS[0].name}/SKILL.md`,
    });
  });
});
