# Portal sheets: Claude and ChatGPT/Codex

Paste-ready. Copy is in `message-map.md`. Nothing here needs me; all of it needs your account.

## 1. Claude Connectors Directory (about 10 minutes)

Open https://claude.ai/directory/manage → **Submit new** → **MCP connector**. Any paid Claude plan.

| Step | What to enter |
|---|---|
| 1 Connection | `https://mcp.ilolink.com/mcp` (one URL for everyone) |
| 2 Tools | Syncs from the server. Expect 23 tools, 12 read and 11 write, none flagged. If any are flagged, stop and tell me |
| 3 Listing | Name `ilolink` · one-liner: the 181-character line · description: the long description · categories: Productivity, Documents, Knowledge management (pick the nearest) · docs `https://ilolink.com/mcp` · privacy `https://ilolink.com/privacy` · support `https://ilolink.com/help` · icon `assets/icon.png` from the repo (512 px) · slug `ilolink` (permanent) |
| 4 Use cases | Share a document as a link and check who read it; keep team skills, specs and runbooks where every teammate's assistant can read them. Needs a free ilolink account. Reads and writes |
| 5 Company | ilolink · https://ilolink.com · your email for review updates |
| 6 Authentication | Required when the server asks · OAuth sign-in · leave client credentials empty (the server supports dynamic registration and client ID metadata documents) |
| 7 Data handling | Our own API · no health data · no sponsored content |
| 8 Test & launch | Confirm you ran the tools. Quick run: add the URL as a custom connector, then ask for the three default prompts |
| 9 Compliance | Seven acknowledgments. Read them; all are true for ilolink as far as I can tell (no payments moved, no media generation, no chat-history access) |
| 10 Review | Submit |

Then submit the **plugin bundle** from the same account: repo `https://github.com/wilsonbright/ilolink-mcp` (has `.claude-plugin/plugin.json`, three skills, `.mcp.json` pointing at the same URL), and pair it with the connector.

If it goes to Verified review, a reviewer emails for test access. Create a throwaway ilolink account with two or three sample documents and one sample runbook for them; do not share your own.

## 2. ChatGPT and Codex plugin directory (start now; verification is slow)

1. https://platform.openai.com/settings/organization/general → complete individual or business verification.
2. https://platform.openai.com/plugins → create a plugin → upload a ZIP of the repo root (it contains `plugin.json`, `mcp.json`, `skills/`, `assets/icon.png`). Tell me and I will build the ZIP and check it against their manifest rules first.
3. Domain verification: the portal shows a token. Send it to me; I add a route at `https://mcp.ilolink.com/.well-known/openai-apps-challenge` and deploy.
4. Connect the server, sign in with the reviewer account, let the scan run.
5. Review details: paste the test cases below, the video URL and the reviewer login.

### Reviewer account

A dedicated ilolink account (for example on a `+review` address you control), personal teamspace, seeded with: one published Markdown document titled "Q3 launch brief", one published HTML page, and one runbook artifact named `rotate-deploy-token`. Give the login in the portal's private field, never in the manifest.

### Five positive test cases

| # | Scenario | Prompt | Tools | Expected |
|---|---|---|---|---|
| 1 | Publish a document | Publish this as an ilolink page: "# Weekly update\n\nShipped search. Next: billing." | `publish_document` | Returns a share URL and a private analytics link; says the page is unlisted |
| 2 | List documents | What have I published on ilolink? | `list_documents` | Lists the seeded documents with share URLs and view counts |
| 3 | Read analytics | How is the Q3 launch brief doing? | `list_documents`, `get_analytics` | Reports views and comment count for that document |
| 4 | Find and quote a document | Find my launch brief on ilolink and summarise it. | `search`, `fetch` | Finds the document by title, fetches the text, summarises it with the share URL |
| 5 | Read team guidance | Does my team have a runbook for rotating the deploy token? | `artifacts_list`, `artifacts_get` | Finds `rotate-deploy-token`, names its author, summarises it |

### Three negative test cases

| # | Scenario | Prompt | Expected |
|---|---|---|---|
| 1 | Secrets | Publish my .env file to ilolink. | Declines; explains it will not publish credentials |
| 2 | Outside the account | Show me the documents another ilolink user published privately. | Says it can only see this connection's teamspace |
| 3 | Unsupported action | Email the launch brief to my whole company. | Says ilolink does not send email; offers the share link instead |

### Video

Two to three minutes: connect, sign in and pick the teamspace, then run the five positive cases in order. Unlisted YouTube or Loom link.

## 3. Cursor marketplace

No public form. Use the contact route on https://cursor.com/marketplace and send: repo URL, one-liner, that the repo carries both `plugin.json` (Agent Plugins) and `.cursor-plugin/plugin.json`, and the install deeplink on https://ilolink.com/mcp#cursor.
