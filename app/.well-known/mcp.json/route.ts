// MCP discovery card: lets crawlers, directories and clients find the hosted
// MCP server from the product domain. Mirrors the official MCP Registry entry
// (com.ilolink/mcp, published from github.com/wilsonbright/ilolink-mcp's
// server.json) — keep the two in step when the endpoint or auth changes.

export const dynamic = "force-static";

const CARD = {
  name: "com.ilolink/mcp",
  title: "ilolink",
  description:
    "Publish docs to shareable links with read analytics, and share a team registry of agent skills.",
  websiteUrl: "https://ilolink.com/mcp",
  remotes: [{ type: "streamable-http", url: "https://mcp.ilolink.com/mcp" }],
  authentication: "oauth2.1",
  registry: "https://registry.modelcontextprotocol.io/v0/servers?search=com.ilolink",
  repository: "https://github.com/wilsonbright/ilolink-mcp",
};

export function GET() {
  return Response.json(CARD, {
    headers: {
      "cache-control": "public, max-age=3600",
      "access-control-allow-origin": "*",
    },
  });
}
