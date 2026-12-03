// llmstxt.org index. Also served to `Accept: text/markdown` requests for /.
import { llmsTxt, MARKDOWN_HEADERS } from "@/lib/mcp/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: MARKDOWN_HEADERS });
}
