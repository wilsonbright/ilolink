// Which unauthenticated MCP requests may be answered without a token.
//
// WHY. Directory scorers and audit sites (checkmcp.dev refused two of our
// products for this) and Claude's lazy authentication all expect a server to
// say who it is and what tools it has before anyone signs in. Every ilolink
// tool acts on a teamspace, so nothing beyond that is public: a tools/call, or
// anything else not listed here, without a token still gets the provider's
// 401 + WWW-Authenticate, which is what starts sign-in in Claude and in every
// client built on the MCP SDK (see claude.com/docs/connectors/building/
// lazy-authentication).
//
// Kept free of Worker-only imports so it runs under vitest in Node.

const ANONYMOUS_METHODS = new Set(["initialize", "ping", "tools/list"]);

type Message = { method?: unknown; id?: unknown };

function messagesOf(body: unknown): Message[] | null {
  const list = Array.isArray(body) ? body : [body];
  if (list.length === 0) return null;
  for (const m of list) if (!m || typeof m !== "object") return null;
  return list as Message[];
}

// True when every message in a JSON-RPC body (single or batch) is discovery:
// initialize, ping, tools/list, or a client notification. A batch that mixes
// in anything else is not, so a tools/call cannot ride along with a
// tools/list to dodge the gate.
export function isAnonymousDiscovery(body: unknown): boolean {
  const messages = messagesOf(body);
  if (!messages) return false;
  return messages.every((m) => {
    if (typeof m.method !== "string") return false;
    if (ANONYMOUS_METHODS.has(m.method)) return true;
    // Notifications carry no id and get no response; the client sends
    // notifications/initialized right after initialize.
    return m.method.startsWith("notifications/") && m.id === undefined;
  });
}

// True when a signed-in request needs a session minted for it first: a POST
// with no Mcp-Session-Id that is not itself an initialize. This is exactly the
// request a client sends right after signing in mid-session, because the
// anonymous discovery server is stateless and never handed it a session id.
export function needsSessionUpgrade(
  method: string,
  sessionId: string | null,
  body: unknown,
): boolean {
  if (method !== "POST" || sessionId) return false;
  const messages = messagesOf(body);
  if (!messages) return false;
  return !messages.some((m) => m.method === "initialize");
}
