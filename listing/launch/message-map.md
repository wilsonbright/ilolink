# ilolink message map

Paste these exactly. Keeping them identical across the registry, server card, README and every directory is what lets answer engines merge the sources.

| Slot | Text | Length |
|---|---|---|
| Name | ilolink | |
| Subtitle (OpenAI, 30 max) | Share docs, see who read them | 29 |
| One-liner (registry, 100 max) | Publish docs to shareable links with read analytics, and share a team registry of agent skills. | 95 |
| Claude one-liner (200 max) | Publish what your assistant writes as a link anyone can open, see how it was read, and keep a shared registry of team skills, specs and runbooks every teammate's assistant can read. | 181 |
| Awesome-list line (10 words) | Publish agent-written docs as links with read analytics. | 9 words |
| Tagline | Give your agent a publish button and a team memory. | |

## Long description (Claude 2,000 max, OpenAI 4,000 max)

ilolink gives an AI assistant two things it lacks: a way to publish what it wrote, and a place to read what your team already knows.

Publish: ask the assistant to share a spec, a report, a brief or an HTML dashboard, and it returns a link anyone can open without signing in. Markdown, HTML, PDF, JSON, CSV, diagrams and images are supported. Updating keeps the same link. You can then ask how the document is doing and get views and comment counts; heatmaps and read-through are on your private dashboard.

Team registry: skills, specs, plans, runbooks and decisions live in one registry that every teammate's assistant can read, so a convention written once in one project is available in all of them. Writes by members can require approval from an admin before any other assistant reads them.

Each connection is bound to one teamspace you choose at sign-in, and membership is checked on every call. Documents published through the connector are unlisted or private by default. Free for one person; team plans are a one-time payment.

## Default prompts

1. Publish this summary to ilolink and give me the link.
2. How many people read the launch brief I published?
3. Does my team have a runbook for this?

## Hooks by audience

- **Agent power user:** Your agent writes a great doc and it dies in the terminal. One command and it can hand you a link instead.
- **Builder choosing tools:** A remote server with OAuth, 23 annotated tools, and a tool list you can read before signing in.
- **Team lead:** The runbook your agent wrote on Tuesday is the one your teammate's agent reads on Thursday, after you approve it.
- **Someone asking an assistant how to share a file:** A link anyone can open, no account needed to read, and you can see whether they did.

## Facts (do not round or embellish)

- Endpoint: https://mcp.ilolink.com/mcp (Streamable HTTP, OAuth 2.1; connector tokens for clients without OAuth)
- 23 tools; 12 read-only, 11 write
- Free: 1 seat, 3 published documents. Team of 5: $9 once, 100 published documents. Team of 10: $19 once, 500 published documents.
- Docs: https://ilolink.com/mcp · Repo: https://github.com/wilsonbright/ilolink-mcp · Registry: com.ilolink/mcp
- Privacy: https://ilolink.com/privacy · Terms: https://ilolink.com/terms · Support: https://ilolink.com/help
