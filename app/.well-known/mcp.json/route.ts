// Older MCP discovery location, still read by scanners (isitagentready and
// others). The SEP-2127 card proper is at https://mcp.ilolink.com/mcp/server-card
// and listed in /.well-known/ai-catalog.json; both come from
// lib/mcp/server-card.ts so they agree with the official registry entry.
import {
  DISCOVERY_HEADERS,
  MCP_REGISTRY_NAME,
  MCP_REPO,
  SERVER_CARD,
} from "@/lib/mcp/server-card";

export const dynamic = "force-static";

const CARD = {
  ...SERVER_CARD,
  $schema: undefined,
  // Registry-shaped remotes (no protocol-version hints) so this card matches
  // the com.ilolink/mcp registry entry field for field.
  remotes: SERVER_CARD.remotes.map(({ type, url }) => ({ type, url })),
  serverCard: `${SERVER_CARD.remotes[0].url}/server-card`,
  authentication: "oauth2.1",
  registry: `https://registry.modelcontextprotocol.io/v0/servers?search=${MCP_REGISTRY_NAME}`,
  repository: MCP_REPO,
};

export function GET() {
  return new Response(JSON.stringify(CARD, null, 2), {
    headers: { ...DISCOVERY_HEADERS, "content-type": "application/json" },
  });
}
