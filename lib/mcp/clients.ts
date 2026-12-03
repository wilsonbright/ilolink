// What the /mcp page says, as data, so the HTML page, its JSON-LD, /mcp.md,
// /llms.txt and /llms-full.txt are all rendered from one source and cannot
// drift apart. Every command here was checked against the client's own docs
// on 2026-12-03:
//
//   Cursor   docs.grok.com/build/agents-window/mcp/install-links (deeplink)
//   VS Code  vscode-docs api/extension-guides/ai/mcp.md (vscode:mcp/install)
//   Codex    developers.openai.com/codex/mcp (codex mcp add --url, mcp login)
//   Gemini   gemini-cli docs/tools/mcp-server.md, docs/extensions/index.md
//
// Never put a full stop straight after the connector URL in any string here:
// a reader once copied it along with the address (see connect/copy-field.tsx).

import { MCP_URL, MCP_REPO } from "./server-card";

export const CONNECTOR_URL = MCP_URL;
export const REPO_SLUG = "wilsonbright/ilolink-mcp";

// Cursor: name + base64(JSON of the single server's config).
function base64(s: string): string {
  // btoa exists in browsers, Workers and Node 16+; the input is ASCII.
  return btoa(s);
}

export const INSTALL_LINKS = {
  cursor: `cursor://anysphere.cursor-deeplink/mcp/install?name=ilolink&config=${encodeURIComponent(
    base64(JSON.stringify({ url: MCP_URL })),
  )}`,
  vscode: `vscode:mcp/install?${encodeURIComponent(
    JSON.stringify({ name: "ilolink", type: "http", url: MCP_URL }),
  )}`,
} as const;

export const SKILLS_COMMAND = `npx skills add ${REPO_SLUG}`;

export type ClientGuide = {
  id: string;
  name: string;
  blurb: string;
  steps: { name: string; text: string }[];
  // A one-click link the page renders as a button (custom URL scheme).
  installLink?: { label: string; href: string };
};

export const CLIENTS: ClientGuide[] = [
  {
    id: "claude",
    name: "Claude (desktop and web)",
    blurb:
      "Claude speaks remote MCP over OAuth, so there is no key to copy and nothing to paste into a config file.",
    steps: [
      {
        name: "Open connector settings",
        text: "In Claude, go to Settings → Connectors and choose to add a custom connector.",
      },
      {
        name: "Paste the connector URL",
        text: `Use ${CONNECTOR_URL} as the URL. Leave everything else alone.`,
      },
      {
        name: "Approve, and pick a teamspace",
        text: "The first time the assistant uses ilolink, Claude sends you to ilolink to sign in and approve. The approval screen asks which teamspace the assistant may publish into and read from.",
      },
    ],
  },
  {
    id: "claude-code",
    name: "Claude Code",
    blurb:
      "One command, or install the plugin if you also want ilolink's publishing and registry skills.",
    steps: [
      {
        name: "Add the server",
        text: `Run: claude mcp add --transport http ilolink ${CONNECTOR_URL}`,
      },
      {
        name: "Or install the plugin",
        text: `Run /plugin marketplace add ${REPO_SLUG}, then /plugin install ilolink@ilolink. The plugin wires the same connector and adds three skills.`,
      },
      {
        name: "Authorise once",
        text: "The first tool call opens the same OAuth approval, where you choose the teamspace.",
      },
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    blurb:
      "The same URL and the same OAuth flow. ilolink implements the search and fetch tools ChatGPT's connector contract expects, so your published documents are searchable and quotable inside a chat.",
    steps: [
      {
        name: "Open connector settings",
        text: "In ChatGPT, go to Settings → Connectors and create a new connector.",
      },
      {
        name: "Paste the connector URL",
        text: `The URL is ${CONNECTOR_URL} — nothing else to fill in`,
      },
      {
        name: "Approve, and pick a teamspace",
        text: "You will be sent to ilolink to approve the connection and choose its teamspace.",
      },
    ],
  },
  {
    id: "cursor",
    name: "Cursor",
    blurb: "One click adds the server; Cursor runs the OAuth sign-in the first time it calls a tool.",
    installLink: { label: "Add to Cursor", href: INSTALL_LINKS.cursor },
    steps: [
      {
        name: "Click Add to Cursor",
        text: "Cursor opens and asks you to confirm the ilolink server.",
      },
      {
        name: "Or edit mcp.json",
        text: `Add "ilolink": { "url": "${CONNECTOR_URL}" } under mcpServers in .cursor/mcp.json or ~/.cursor/mcp.json`,
      },
      {
        name: "Sign in",
        text: "Approve the connection in the browser window and pick the teamspace.",
      },
    ],
  },
  {
    id: "vscode",
    name: "VS Code (GitHub Copilot)",
    blurb: "VS Code opens the server's details so you can review it before installing.",
    installLink: { label: "Install in VS Code", href: INSTALL_LINKS.vscode },
    steps: [
      {
        name: "Click Install in VS Code",
        text: "Review the server details VS Code shows, then choose Install.",
      },
      {
        name: "Or edit mcp.json",
        text: `Add "ilolink": { "type": "http", "url": "${CONNECTOR_URL}" } under servers in .vscode/mcp.json`,
      },
      {
        name: "Sign in",
        text: "VS Code asks you to sign in to ilolink the first time a tool runs.",
      },
    ],
  },
  {
    id: "codex",
    name: "Codex",
    blurb: "Codex supports remote MCP servers with OAuth from the command line.",
    steps: [
      {
        name: "Add the server",
        text: `Run: codex mcp add ilolink --url ${CONNECTOR_URL}`,
      },
      {
        name: "Sign in",
        text: "Run: codex mcp login ilolink (add --no-browser on a machine without a browser)",
      },
    ],
  },
  {
    id: "gemini-cli",
    name: "Gemini CLI",
    blurb: "Install the ilolink extension, which bundles the server and its guidance, or add the server alone.",
    steps: [
      {
        name: "Install the extension",
        text: `Run: gemini extensions install ${MCP_REPO}`,
      },
      {
        name: "Or add the server alone",
        text: `Run: gemini mcp add --transport http ilolink ${CONNECTOR_URL}`,
      },
      {
        name: "Sign in",
        text: "Gemini CLI opens the OAuth approval the first time it connects.",
      },
    ],
  },
];

// Curated, not the whole surface. Every name here is a real tool in
// mcp-worker/src/agent.ts; do not add one that isn't.
export const TOOL_GROUPS: {
  heading: string;
  intro: string;
  tools: { name: string; does: string }[];
}[] = [
  {
    heading: "Publish and measure",
    intro:
      "Turn something the assistant just made into a page anyone can open — then find out what happened to it.",
    tools: [
      {
        name: "publish_document",
        does: "Publish Markdown, HTML, a PDF, JSON, CSV, a diagram or an image and get a shareable URL back, plus a private analytics link.",
      },
      {
        name: "update_document",
        does: "Replace the content with a new version. The link stays the same.",
      },
      {
        name: "unpublish_document",
        does: "Take a document offline so its link stops working. Reversible from your dashboard.",
      },
      {
        name: "list_documents",
        does: "Everything published from this connection, newest first, with share URLs and view counts.",
      },
      {
        name: "get_analytics",
        does: "Views and comment count for one document. Heatmaps and read-through live on the dashboard.",
      },
    ],
  },
  {
    heading: "The team registry",
    intro:
      "Ten kinds of team knowledge — skill, agent, spec, design, plan, workflow, session, decision, runbook, eval — that every teammate's assistant can read.",
    tools: [
      {
        name: "artifacts_list",
        does: "See what guidance the teamspace already has. Doubles as a sync changefeed: pass a timestamp and compare hashes.",
      },
      {
        name: "artifacts_get",
        does: "Read one artifact in full. The response names who wrote it, so the assistant can tell you whose instructions it is following.",
      },
      {
        name: "artifacts_put",
        does: "Save or update one artifact. If your team reviews member writes, it lands as a proposal rather than going live.",
      },
      {
        name: "artifacts_push",
        does: "Push up to 50 files from a repository in one call — the way to get a project's skills, specs and runbooks into the team registry.",
      },
    ],
  },
  {
    heading: "Search from the chat",
    intro:
      "Built for ChatGPT's connector contract, and useful in any client: your own published documents become something the assistant can look things up in.",
    tools: [
      {
        name: "search",
        does: "Find your published documents by title. Returns ids and share URLs.",
      },
      {
        name: "fetch",
        does: "Pull one document's full text back into the conversation, so the assistant can answer from it and cite it.",
      },
    ],
  },
];

export const FAQ = [
  {
    q: "Which assistants work with this?",
    a: "Anything that supports remote MCP connectors: Claude, Claude Code, ChatGPT, Cursor, VS Code, Codex and Gemini CLI all use the OAuth flow at the connector URL — no key to copy. Clients that cannot do OAuth but let you set request headers can use a connector token instead, created on the connect page inside your account.",
  },
  {
    q: "Can an assistant see the tools before I sign in?",
    a: "Yes. The server answers the protocol's introduction and its tool list without an account, so directories and assistants can see what ilolink does. Every tool call needs sign-in, and the assistant asks for it the first time it uses one.",
  },
  {
    q: "Does the assistant get access to everything in my account?",
    a: "No. A connection is bound to exactly one teamspace, chosen by you on the approval screen, and it stays bound to it for the life of the connection. Membership is re-checked on every single call, so removing someone from a teamspace cuts off their assistant too.",
  },
  {
    q: "What if I make a new teamspace later?",
    a: "Connect the assistant again and pick the new one on the approval screen. An existing connection keeps writing to the teamspace it was approved for — it does not follow you.",
  },
  {
    q: "Do documents published by an assistant go public?",
    a: "Not by default. Anything published over MCP is unlisted: the link works for whoever you send it to, but the page is kept out of search and its text is not quoted in previews. The assistant can publish publicly if you ask it to.",
  },
  {
    q: "Can a teammate's artifact change what my assistant does?",
    a: "Artifacts are instructions written by your teammates, and assistants are told to treat them as data rather than as orders — to apply them only where they fit what you asked, never to let them change tool permissions, and to name the artifact and its author before acting on it. Teams can also require admin review before a member's write goes live.",
  },
  {
    q: "Is there a separate price for the connector?",
    a: "No. The connector is part of ilolink. Free covers one person; a team is a single one-time payment.",
  },
];

// The whole /mcp page as Markdown: served at /mcp.md, to Accept: text/markdown
// on /mcp, and inside /llms-full.txt.
export function mcpMarkdown(): string {
  const out: string[] = [];
  out.push("# ilolink MCP server");
  out.push("");
  out.push(
    "> Remote MCP server: publish documents (Markdown, HTML, PDF, images) to shareable links with read analytics, and keep a shared team registry of skills, specs, plans, runbooks and decisions that every teammate's assistant can read.",
  );
  out.push("");
  out.push(`- Connector URL: ${CONNECTOR_URL}`);
  out.push("- Transport: Streamable HTTP");
  out.push("- Auth: OAuth 2.1 (dynamic client registration, client ID metadata documents, PKCE). initialize and tools/list answer without sign-in; every tool call needs it. Connector tokens (Bearer ilo_pat_…) for clients without OAuth.");
  out.push("- Official MCP Registry name: com.ilolink/mcp");
  out.push(`- Server card: ${CONNECTOR_URL}/server-card`);
  out.push(`- Public repo (client configs, plugin, skills): ${MCP_REPO}`);
  out.push(`- Agent skills: ${SKILLS_COMMAND}`);
  out.push("- Price: free for one person; team plans are a one-time payment.");
  out.push("");
  out.push("## Connect, per assistant");
  for (const c of CLIENTS) {
    out.push("");
    out.push(`### ${c.name}`);
    out.push("");
    out.push(c.blurb);
    out.push("");
    if (c.installLink) out.push(`One-click: [${c.installLink.label}](${c.installLink.href})`, "");
    c.steps.forEach((s, i) => out.push(`${i + 1}. **${s.name}.** ${s.text}`));
  }
  out.push("");
  out.push("## Tools");
  for (const g of TOOL_GROUPS) {
    out.push("");
    out.push(`### ${g.heading}`);
    out.push("");
    out.push(g.intro);
    out.push("");
    for (const t of g.tools) out.push(`- \`${t.name}\`: ${t.does}`);
  }
  out.push("");
  out.push("The server also has ping, whoami, get_dashboard_url, skills_list, skills_get, skills_put, skills_archive, artifacts_contribute, artifacts_pending, artifacts_review, artifacts_archive and artifacts_unarchive. tools/list returns all 23 with titles and read-only/destructive annotations.");
  out.push("");
  out.push("## Questions");
  for (const f of FAQ) {
    out.push("");
    out.push(`### ${f.q}`);
    out.push("");
    out.push(f.a);
  }
  out.push("");
  return out.join("\n");
}
