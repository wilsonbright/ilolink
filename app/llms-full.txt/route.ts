import { llmsFullTxt, MARKDOWN_HEADERS } from "@/lib/mcp/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), { headers: MARKDOWN_HEADERS });
}
