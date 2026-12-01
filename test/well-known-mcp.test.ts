import { describe, it, expect } from "vitest";
import { GET } from "@/app/.well-known/mcp.json/route";

// The discovery card must agree with the official MCP Registry entry
// (com.ilolink/mcp) and the live connector URL; directories read both.
describe("/.well-known/mcp.json", () => {
  it("serves the registry name, remote endpoint and auth", async () => {
    const res = GET();
    expect(res.headers.get("content-type")).toContain("application/json");
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    const card = await res.json();
    expect(card.name).toBe("com.ilolink/mcp");
    expect(card.remotes).toEqual([
      { type: "streamable-http", url: "https://mcp.ilolink.com/mcp" },
    ]);
    expect(card.authentication).toBe("oauth2.1");
    expect(card.repository).toBe("https://github.com/wilsonbright/ilolink-mcp");
  });

  it("keeps the description inside the registry's 100-char limit", async () => {
    const card = await GET().json();
    expect(card.description.length).toBeLessThanOrEqual(100);
  });
});
