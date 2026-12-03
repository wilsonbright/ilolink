// RFC 9727 API catalog (an RFC 9264 linkset) pointing at the MCP server's
// documentation and its machine-readable server card.
import { DISCOVERY_HEADERS, MCP_DOCS, MCP_URL } from "@/lib/mcp/server-card";

export const dynamic = "force-static";

const LINKSET = {
  linkset: [
    {
      anchor: MCP_URL,
      "service-doc": [{ href: MCP_DOCS, type: "text/html" }, { href: "https://ilolink.com/mcp.md", type: "text/markdown" }],
      "service-desc": [{ href: `${MCP_URL}/server-card`, type: "application/mcp-server-card+json" }],
    },
  ],
};

export function GET() {
  return new Response(JSON.stringify(LINKSET, null, 2), {
    headers: {
      ...DISCOVERY_HEADERS,
      "content-type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
    },
  });
}
