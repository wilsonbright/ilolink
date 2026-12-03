# ilolink MCP: agent discovery audit (2026-12-03)

Method and reusable playbook: `~/.claude/skills/mcp-directory-listing/references/agent-discovery.md`.
Re-run: `~/.claude/skills/mcp-directory-listing/scripts/discovery-audit.sh https://ilolink.com https://mcp.ilolink.com/mcp com.ilolink/mcp wilsonbright/ilolink-mcp`
Raw output: `listing/research/audit-ilolink.txt` (git-ignored). Cloudflare isitagentready score: level 2 of 5 ("Bot-Aware").

## What is already in place

- Official MCP Registry (`com.ilolink/mcp`), Glama connector page, public repo with `server.json`, `glama.json`, `.mcp.json`, Claude Code plugin + marketplace, `gemini-extension.json`, three skills.
- OAuth discovery on the MCP origin; dynamic client registration and client ID metadata documents advertised.
- All 23 tools have a `title` and `readOnlyHint` (checked in `mcp-worker/src/agent.ts`).
- `/.well-known/mcp.json`, `robots.txt` with Content-Signal, sitemap, JSON-LD (Article, HowTo, FAQ) on `/mcp`.
- About 60 community directory submissions (see `directories.csv`).

## Gaps, by impact

| # | Gap | Evidence | Who | Size |
|---|---|---|---|---|
| 1 | Not in the Claude Connectors Directory. It is now open to any paid Claude plan and auto-lists as Community | claude.com/docs, read 2026-12-03; tracker said "Team/Enterprise" | owner submits; I prepare the sheet | 1–2 h |
| 2 | Server `instructions` tells the agent to act unprompted ("Contribute back without being asked", "At the start of a non-trivial task, call artifacts_list"). Claude's review criteria reject text that instructs calling tools the user did not request | `mcp-worker/src/agent.ts:156`; review-criteria.md | code change, needs your call | small |
| 3 | Not in the ChatGPT/Codex plugin directory. Needs a ZIP with `plugin.json` + `mcp.json`, identity verification, domain token route, reviewer account, five test cases, a video | developers.openai.com, read 2026-12-03 | owner; I build the package | half day |
| 4 | `initialize` and `tools/list` return 401 without a token, so audit sites cannot score the server (checkmcp already refused Clema and Sortance for this) | audit output | code change, needs your call | small |
| 5 | No `llms.txt`, no `/.well-known/ai-catalog.json`, no server card at `https://mcp.ilolink.com/mcp/server-card` (returns 401), no markdown version of `/mcp`, no `Link` headers, no agent-skills index, no `security.txt` | audit output | code | 2–4 h |
| 6 | Repo lacks the portable `plugin.json` + `mcp.json` (ChatGPT/Codex, Cursor), `.codex-plugin`, `.cursor-plugin`, `AGENTS.md`, and has no GitHub release | audit output | repo | 1 h |
| 7 | No one-click install links (Cursor deeplink, VS Code link) and no `npx skills add wilsonbright/ilolink-mcp` on `/mcp` or the README; skills.sh has no ilolink entry | page and API checked | code + repo | 1 h |
| 8 | `/mcp` covers only Claude, Claude Code and ChatGPT. No pages for Cursor, VS Code, Codex, Gemini CLI or Windsurf; JSON-LD `dateModified` is 2026-08-12 and there is no `SoftwareApplication` block | page source | content | 2–3 h |
| 9 | Gemini CLI gallery does not list ilolink yet (GitHub code search has indexed the manifest, so it may be crawl lag) | geminicli.com checked | re-check in a few days | none |
| 10 | Cursor marketplace: plugins are submitted through the team, no public form found | docs.grok.com | owner asks | small |
| 11 | GitHub MCP Registry page still 404 (nomination email sent 12-01) | github.com/mcp/com.ilolink/mcp | wait | none |

## Suggested order

1. Decide gaps 2 and 4 (they change product behaviour).
2. One code change for gaps 5, 7, 8 on the site and worker; one repo change for gap 6.
3. Owner submits Claude (gap 1), then OpenAI (gap 3) with the prepared sheets.
4. Re-run the audit and the isitagentready scan; update `directories.csv`.

## Status 2026-12-03 (after commit 5083e7b, deployed)

- Done and verified live: gaps 2 (instructions reworded), 4 (anonymous initialize/tools/list; tool calls still 401), 5 (llms.txt, llms-full.txt, /mcp.md, Accept: text/markdown, Link headers, AI catalog, server card, api-catalog, agent-skills index, security.txt), 6 (plugin.json, mcp.json, .codex-plugin, AGENTS.md, release v1.0.1), 7 (Cursor and VS Code install buttons, npx skills command), 8 (/mcp covers Cursor, VS Code, Codex, Gemini CLI; SoftwareApplication JSON-LD).
- isitagentready: level 2 → level 4 ("Agent-Integrated"). Audit script: 2 misses left (GitHub MCP Registry, curated; `.cursor-plugin/plugin.json`, optional because Cursor reads the root plugin.json).
- Held back: `skills/ilolink-contribute` and `skills/ilolink-skill-registry` still say "contribute without being asked", so only `ilolink-publish` is in /.well-known/agent-skills. Decide whether to reword them (they also ship in the Claude Code plugin).
- Still owner-only: gap 1 (Claude directory), gap 3 (ChatGPT/Codex directory), gap 10 (Cursor marketplace).
