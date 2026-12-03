// Markdown version of /mcp for agents. Also served to `Accept: text/markdown`
// requests for /mcp (see the rewrite in next.config.ts).
import { mcpMarkdown } from "@/lib/mcp/clients";
import { MARKDOWN_HEADERS } from "@/lib/mcp/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(mcpMarkdown(), { headers: MARKDOWN_HEADERS });
}
