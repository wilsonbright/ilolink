// SEP-2127 AI Catalog: domain-level discovery of ilolink's MCP server card.
import { AI_CATALOG, AI_CATALOG_MEDIA_TYPE, DISCOVERY_HEADERS } from "@/lib/mcp/server-card";

export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(AI_CATALOG, null, 2), {
    headers: { ...DISCOVERY_HEADERS, "content-type": AI_CATALOG_MEDIA_TYPE },
  });
}
