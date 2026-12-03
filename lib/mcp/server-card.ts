// The one public description of the ilolink MCP server, shared by every
// discovery surface so they cannot drift apart:
//
//   https://mcp.ilolink.com/mcp/server-card       SEP-2127 server card (mcp-worker)
//   https://ilolink.com/.well-known/ai-catalog.json  SEP-2127 AI catalog (inline card)
//   https://ilolink.com/.well-known/mcp.json      older card location, still read by scanners
//   https://ilolink.com/llms.txt                  plain-text summary for LLMs
//
// Must agree with the official MCP Registry entry (com.ilolink/mcp, the
// server.json in github.com/wilsonbright/ilolink-mcp): name, description,
// websiteUrl and remotes are copied from it. Only public facts belong here.

export const MCP_URL = "https://mcp.ilolink.com/mcp";
export const MCP_REGISTRY_NAME = "com.ilolink/mcp";
export const MCP_REPO = "https://github.com/wilsonbright/ilolink-mcp";
export const MCP_DOCS = "https://ilolink.com/mcp";

// The registry caps this at 100 characters (test/well-known-mcp.test.ts).
export const MCP_SHORT_DESCRIPTION =
  "Publish docs to shareable links with read analytics, and share a team registry of agent skills.";

export const SERVER_CARD_MEDIA_TYPE = "application/mcp-server-card+json";
export const AI_CATALOG_MEDIA_TYPE = "application/ai-catalog+json";

export const SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: MCP_REGISTRY_NAME,
  title: "ilolink",
  description: MCP_SHORT_DESCRIPTION,
  version: "1.0.0",
  websiteUrl: MCP_DOCS,
  repository: { url: MCP_REPO, source: "github" },
  icons: [
    { src: "https://ilolink.com/icon.svg", mimeType: "image/svg+xml" },
    {
      src: "https://raw.githubusercontent.com/wilsonbright/ilolink-mcp/main/assets/icon.png",
      mimeType: "image/png",
      sizes: ["512x512"],
    },
  ],
  remotes: [
    {
      type: "streamable-http",
      url: MCP_URL,
      supportedProtocolVersions: ["2025-03-26", "2025-06-18", "2025-11-25"],
    },
  ],
} as const;

export const AI_CATALOG = {
  specVersion: "1.0",
  entries: [
    {
      identifier: "urn:air:ilolink.com:mcp:ilolink",
      type: SERVER_CARD_MEDIA_TYPE,
      url: `${MCP_URL}/server-card`,
    },
  ],
} as const;

// CORS and caching per the server-card discovery doc: public, read-only data.
export const DISCOVERY_HEADERS: Record<string, string> = {
  "cache-control": "public, max-age=3600",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET",
  "access-control-allow-headers": "Content-Type, If-None-Match",
  "access-control-expose-headers": "ETag",
};
