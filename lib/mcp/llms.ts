// /llms.txt (llmstxt.org): a short Markdown index for language models, and
// /llms-full.txt: the same plus the full MCP page inline. Both lead with the
// MCP server because that is what an agent reading them can act on.

import { SITE_DESCRIPTION, SITE_URL } from "@/lib/seo/site";
import { CONNECTOR_URL, SKILLS_COMMAND, mcpMarkdown } from "./clients";
import { MCP_REGISTRY_NAME, MCP_REPO } from "./server-card";

export function llmsTxt(): string {
  return [
    "# ilolink",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "ilolink publishes documents (Markdown, HTML, PDF, .docx, images) as links anyone can open without signing in, shows how each one was read (views, read-through, heatmaps), and hosts a team registry of skills, specs, plans, runbooks and decisions that every teammate's AI assistant can read.",
    "",
    "## MCP server",
    "",
    `- Connector URL: ${CONNECTOR_URL} (Streamable HTTP, OAuth 2.1; tool list readable without sign-in)`,
    `- [Setup for Claude, ChatGPT, Cursor, VS Code, Codex and Gemini CLI](${SITE_URL}/mcp.md): Markdown version of ${SITE_URL}/mcp`,
    `- [Server card](${CONNECTOR_URL}/server-card): SEP-2127 metadata; also listed in [${SITE_URL}/.well-known/ai-catalog.json](${SITE_URL}/.well-known/ai-catalog.json)`,
    `- Official MCP Registry: ${MCP_REGISTRY_NAME}`,
    `- [Public repo](${MCP_REPO}): client configs, Claude Code plugin, Gemini CLI extension, skills`,
    `- Agent skills: \`${SKILLS_COMMAND}\``,
    "",
    "## Product",
    "",
    `- [Home](${SITE_URL}/): publish a document and get a link`,
    `- [Pricing](${SITE_URL}/pricing): free for one person; a team is a one-time payment`,
    `- [Quick start](${SITE_URL}/guides/quick-start)`,
    `- [Capabilities](${SITE_URL}/guides/capabilities)`,
    `- [Limitations](${SITE_URL}/guides/limitations)`,
    `- [Reading your analytics](${SITE_URL}/guides/reading-your-analytics)`,
    `- [FAQ](${SITE_URL}/faq)`,
    "",
    "## Optional",
    "",
    `- [Full text for LLMs](${SITE_URL}/llms-full.txt)`,
    `- [Guides](${SITE_URL}/guides)`,
    `- [Help](${SITE_URL}/help)`,
    `- [Privacy](${SITE_URL}/privacy)`,
    `- [Terms](${SITE_URL}/terms)`,
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  return `${llmsTxt()}\n---\n\n${mcpMarkdown()}`;
}

export const MARKDOWN_HEADERS: Record<string, string> = {
  "content-type": "text/markdown; charset=utf-8",
  "cache-control": "public, max-age=3600",
  "access-control-allow-origin": "*",
  vary: "Accept",
};
