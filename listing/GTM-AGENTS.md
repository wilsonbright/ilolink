# ilolink for agents: go-to-market (2026-12-03)

Reusable playbook this follows: `~/.claude/skills/mcp-directory-listing/references/agent-gtm.md`.
Venue data: `~/.claude/skills/mcp-directory-listing/data/agent-venues.csv` (56 venues) and `listing/directories.csv` (ilolink's own tracker).
Drafts for everything the owner posts or submits: `listing/launch/`.

## Position

**Give your agent a publish button and a team memory.**

Two verbs an agent already needs:
- **Publish.** The agent wrote a spec, a report, an HTML dashboard. It sits in a chat window. `publish_document` turns it into a link anyone can open, and `get_analytics` says whether they read it.
- **Remember.** The team's decisions, runbooks and skills live in one registry every teammate's agent can read (`artifacts_list`, `artifacts_get`), with human review on writes.

Proof points to use, all true today: remote server, nothing to install; tool list visible before sign-in; 23 tools, every one annotated read or write; free for one person (3 published documents); a team of five is $9 once.

Do not lead with "MCP server for document sharing". Lead with the sentence a user says: "Share this with the team."

## Where each audience finds it

| Tier | Audience | Channel | State on 2026-12-03 |
|---|---|---|---|
| T1 | The agent, mid-task | Claude Connectors Directory, ChatGPT/Codex plugin directory, Cursor marketplace, Gemini gallery | Not listed in any. Owner submissions; sheets in `launch/portal-sheets.md`. Gemini is crawl lag |
| T2 | Agent power users | Skills and plugin marketplaces | **Started today.** skills.sh live, SkillMD.ai published; the rest need sign-in |
| T3 | Builders | MCP directories and registries | ~60 submitted, 6+ live; 17 sign-in venues still on the owner |
| T4 | People asking an assistant | Docs, HN, Reddit, listicles | `/mcp` covers seven clients; no launch posts yet |
| T5 | Readers of published pages | The published page itself | **No loop.** Pages carry no link back (see proposal below) |

## The wedge

`ilolink-publish`. Its trigger is something every user says ("share this", "give me a link"), and it works for one person on the free plan. Every skills listing leads with it. The two registry skills need a team to pay off; they ride along in the plugin.

## Three-week sequence

Dates assume a start on Thu 2026-12-03. Move the launch week if the Claude listing is not live by 12-11: launching without it wastes the moment.

**Week 0 (Dec 3 to 6): foundations**
- [x] Skills reworded to offer before filing; all three in the site's skills index; repo v1.0.2.
- [x] skills.sh seeded: https://skills.sh/wilsonbright/ilolink-mcp
- [x] SkillMD.ai published; llmstxt.site submitted.
- [ ] **Owner:** Claude directory, MCP connector (10 minutes with the sheet). Then the plugin bundle.
- [ ] **Owner:** start OpenAI identity verification (the slowest step).
- [ ] **Owner:** star the repo yourself and ask two or three teammates. Lists gate on 10, 20 and 100 stars; it has 0.
- [ ] Baseline the metrics below.

**Week 1 (Dec 7 to 13): fill the catalogs**
- [ ] **Owner:** sign-in sheet, about 20 minutes: claudemarketplaces.com, ClawHub, Skills Directory, Tessl, directory.llmstxt.cloud, plus the 17 MCP venues already in `HANDOFF.md`.
- [ ] Retry agentskill.sh (server errors today), MCP Pub and MCP Archive.
- [ ] Record the OpenAI demo video (walk through the five test cases).
- [ ] Decide the awesome-list PR batch (see below).

**Week 2 (Dec 14 to 20): launch**
- [ ] Tue Dec 15: Show HN, morning US Eastern. Stay in the thread all day.
- [ ] Wed Dec 16: r/mcp. Thu Dec 17: r/ClaudeAI or r/ClaudeCode. Fri Dec 18: r/AI_Agents. One per day; read each sidebar first.
- [ ] Thu Dec 17: Product Hunt refresh using `launch/product-hunt-2026-08-14/` assets, plus DevHunt and Peerlist.
- [ ] Newsletter pitches the same week.

**Week 3 onward: compounding**
- [ ] Dec 15: repo turns 14 days old, which unlocks heilcheng and hesreallyhim age rules (stars still apply).
- [ ] A comparison page: "ways to share what your AI assistant wrote" (ilolink, gists, Notion, Google Docs, Netlify Drop), honest about limits.
- [ ] Weekly sweep: PRs, inbox, each directory searched for "ilolink".

## Venue status from today's sweep

56 venues classified; counts by what can happen next.

| Group | Count | Venues |
|---|---|---|
| Done today, with proof | 3 | skills.sh (live), SkillMD.ai ("Published successfully!"), llmstxt.site (thank-you page) |
| Retry | 1 | agentskill.sh (their API returned 524 and 500) |
| Crawled, nothing to submit | 4 | SkillsMP, Gemini gallery, GitHub topic pages (topics already set), quemsah list |
| Owner sign-in, free | 8 | claudemarketplaces.com, ClawHub, Skills Directory, Tessl, Agensi, SkillHub, directory.llmstxt.cloud (captcha), hesreallyhim issue form (not eligible yet) |
| Owner portal | 3 | Anthropic plugin directory, OpenAI plugin directory, Cursor marketplace |
| PR, needs your OK | 9 | BuildWithClaude, aitmpl.com, github/awesome-copilot, BehiSecc, composio-community (two lists), libukai, karanb192, spencerpauly |
| PR, not eligible yet | 4 | VoltAgent (usage), heilcheng (20 stars, 14 days), travisvn (not SaaS), ComposioHQ (copies the skill into their repo; your call) |
| Paid only | 2 | skiln.co, pluginmarketplace.ai ($250) |
| Down | 2 | claude-plugins.dev, claudedirectory.org |
| Not a listing venue | 5 groups | agent registries (3 groups), tool hubs, clients without a directory |
| Owner posts | 6 groups | Show HN, Product Hunt, subreddits, DevHunt/Peerlist, Discords, newsletters |

Not opened: Tencent SkillHub and the Chinese-language stores (a survey lists 70+), LobeHub Skills and Ragspaces (no submit route found). The sweep ran serially in one session; a second pass with parallel agents would mostly add long-tail and non-English venues.

## Awesome-list PRs: recommendation

Open none this week. The repo is two days old with no stars, most lists set a floor, and several exclude hosted products. Ask again on Dec 15 with whatever stars exist. The three with no stated floor (BehiSecc, composio-community/awesome-claude-plugins, composio-community/awesome-codex-skills) are the first batch.

## Proposal: a link back on agent-published pages

Today a published page shows no ilolink mark (checked `content-worker/src/index.ts` and `widget-script.ts`: no badge or footer). Every page an agent publishes is read by people who have never heard of ilolink.

Proposal, for you to decide: a one-line footer on pages published over MCP on the free plan, "Published with ilolink · publish from your own assistant", linking to `/mcp`. Off for paid teams, or a setting. It changes what your customers' readers see, so it is your call, and it is the only channel here that grows with usage instead of with effort.

## Metrics

Baseline now, then weekly. Sources already exist except where noted.

| Metric | Source |
|---|---|
| New connections per day, by client | OAuth grants (`/grants` data) and `mcp_audit.client` |
| Activation: first `publish_document` in a new connection's first day | `mcp_audit` |
| skills.sh installs | https://skills.sh/wilsonbright/ilolink-mcp |
| Listings live, per tier | `listing/directories.csv` |
| Visits to `/mcp`, `/mcp.md`, `/llms.txt` and their referrers | analytics; not yet split out |
| Repo stars | GitHub |

## Risks

- **Review rejection.** Mitigated: instructions and skills no longer order unprompted actions; every tool is annotated. Unknown until a reviewer looks.
- **Launch before listings.** A Show HN that sends people to "add a custom connector" converts worse than "find ilolink in the directory". Hence the order.
- **Free plan cap.** Three published documents is tight for someone trying it from a launch post. Consider whether launch week deserves a higher cap; your pricing call.
- **agentskill.sh and similar scanners** may grade the skills; no grade seen yet.
