// Anonymous discovery and the session upgrade that follows sign-in.
//
// See ./discovery-gate.ts for which requests count as discovery and why.
//
// The anonymous server is NOT the per-session Durable Object. The agents
// library fixes a session's props when the session starts, so an anonymous
// session reused after sign-in would keep acting as nobody. Instead each
// anonymous request gets a throwaway, stateless McpServer whose tools are
// registered by the real IlolinkMCP.init(): same names, schemas, titles,
// annotations and instructions, by construction. Its handlers never run,
// because the gate only lets initialize, ping and tools/list through.

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { IlolinkMCP, SERVER_INFO, SERVER_INSTRUCTIONS, type Env } from "./agent";
import { needsSessionUpgrade } from "./discovery-gate";
import {
  DISCOVERY_HEADERS,
  SERVER_CARD,
  SERVER_CARD_MEDIA_TYPE,
} from "../../lib/mcp/server-card";

async function discoveryServer(env: Env): Promise<McpServer> {
  const server = new McpServer(SERVER_INFO, { instructions: SERVER_INSTRUCTIONS });
  // init() only registers tools; it reads this.server at registration time
  // and this.env/this.props only inside handlers, which the gate never lets
  // run here.
  const shell = Object.create(IlolinkMCP.prototype) as {
    server: McpServer;
    env: Env;
    init(): Promise<void>;
  };
  shell.server = server;
  shell.env = env;
  await IlolinkMCP.prototype.init.call(shell);
  return server;
}

export async function handleAnonymousDiscovery(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  const server = await discoveryServer(env);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // stateless: no session to inherit later
    enableJsonResponse: true,
  });
  await server.connect(transport);
  const res = await transport.handleRequest(request);
  ctx.waitUntil(server.close().catch(() => {}));
  return res;
}

// GET (standalone SSE stream) and DELETE (end session) mean nothing for a
// stateless anonymous server; 405 is the spec's answer and SDK clients carry on.
export function anonymousMethodNotAllowed(): Response {
  return new Response(null, { status: 405, headers: { allow: "POST" } });
}

let cardEtag: string | null = null;
async function etagOf(body: string): Promise<string> {
  if (cardEtag) return cardEtag;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body));
  const hex = [...new Uint8Array(digest)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
  cardEtag = `"${hex}"`;
  return cardEtag;
}

// GET <mcp-url>/server-card, the location SEP-2127 reserves. Public, cacheable.
export async function handleServerCard(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: DISCOVERY_HEADERS });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { allow: "GET, HEAD, OPTIONS" } });
  }
  const body = JSON.stringify(SERVER_CARD, null, 2);
  const etag = await etagOf(body);
  const headers = { ...DISCOVERY_HEADERS, "content-type": SERVER_CARD_MEDIA_TYPE, etag };
  if (request.headers.get("if-none-match") === etag) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
}

type Handler = { fetch(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> };

// A client that discovered the server anonymously holds no session id. When
// it signs in mid-conversation and retries its tools/call, that request has a
// token but no Mcp-Session-Id, which the session layer rejects with 400. Mint
// the session it would have had: initialize, initialized, then the original
// request on the new session. The response carries the new Mcp-Session-Id, and
// MCP SDK clients adopt a session id from any response.
export async function withSessionUpgrade(
  inner: Handler,
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  if (request.method !== "POST" || request.headers.get("mcp-session-id")) {
    return inner.fetch(request, env, ctx);
  }
  const text = await request.clone().text();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return inner.fetch(request, env, ctx);
  }
  if (!needsSessionUpgrade(request.method, null, body)) {
    return inner.fetch(request, env, ctx);
  }

  const headers = new Headers(request.headers);
  headers.delete("content-length");
  headers.set("content-type", "application/json");
  headers.set("accept", "application/json, text/event-stream");
  const protocolVersion = request.headers.get("mcp-protocol-version") ?? "2025-06-18";

  const init = await inner.fetch(
    new Request(request.url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: "ilolink-session-upgrade",
        method: "initialize",
        params: {
          protocolVersion,
          capabilities: {},
          clientInfo: { name: "ilolink-session-upgrade", version: "1" },
        },
      }),
    }),
    env,
    ctx,
  );
  const sessionId = init.headers.get("mcp-session-id");
  await init.text().catch(() => "");
  if (!init.ok || !sessionId) return inner.fetch(request, env, ctx);

  headers.set("mcp-session-id", sessionId);
  headers.set("mcp-protocol-version", protocolVersion);
  const initialized = await inner.fetch(
    new Request(request.url, {
      method: "POST",
      headers,
      body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    }),
    env,
    ctx,
  );
  await initialized.text().catch(() => "");

  const forwardHeaders = new Headers(request.headers);
  forwardHeaders.set("mcp-session-id", sessionId);
  return inner.fetch(
    new Request(request.url, { method: "POST", headers: forwardHeaders, body: text }),
    env,
    ctx,
  );
}
