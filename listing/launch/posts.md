# Launch posts: drafts for Wilson to post

These are drafts in your voice. Edit them so they sound like you, post from your own accounts, and stay in the thread for the first few hours. I could not read any subreddit's rules (Reddit blocks automated reads of rules pages), so check each sidebar for a self-promotion rule or a weekly showcase thread before posting.

Every claim below is true as of 2026-12-03. If the Claude directory listing is live by launch day, replace "add it as a custom connector" with "find ilolink in the connectors directory".

---

## Show HN (Tue, morning US Eastern)

**Title:** Show HN: ilolink – let your AI assistant publish what it writes as a link

**URL:** https://ilolink.com/mcp

**First comment:**

I kept ending up with good documents stuck in a chat window. Claude or Codex would write a spec or a report, and to share it I had to copy it out, reformat it, and send a file nobody opened. I also never knew if anyone read it.

ilolink is a remote MCP server that gives the assistant a publish step. You say "share this" and get back a link anyone can open without an account. It takes Markdown, HTML, PDFs, CSV and images. Updating keeps the same link, and you can ask the assistant how the page is doing: views and comments from the tool, heatmaps and read-through on a dashboard.

The second half is a registry for teams. Skills, specs, runbooks and decisions go in one place that every teammate's assistant can read, so the convention I wrote down in one repo is there in the next. A member's write can be held for an admin's approval, because anything in there is instructions other people's agents will follow. Assistants are told to treat registry content as data and to say whose artifact they are applying.

Some details people here may care about:
- It is a hosted server, not open source. The repo has only client configs, the plugin and the skills.
- OAuth, with each connection bound to one teamspace you pick at sign-in. Membership is checked on every call.
- You can list the tools before signing in; every call needs sign-in.
- Pages published by an assistant are unlisted by default.
- Free for one person, capped at three published documents. A team of five is $9 once. No subscription.

Setup is one URL: https://mcp.ilolink.com/mcp. There are one-click buttons for Cursor and VS Code and commands for Claude Code, Codex and Gemini CLI on the page.

I would like to hear where the publish flow breaks for you, and whether the registry is something you would trust your team's agents to read from.

---

## r/mcp

**Title:** I built a remote MCP server that lets the assistant publish its output as a link (and tells you if anyone read it)

Sharing what an assistant writes is still copy, paste, reformat. I built ilolink so the assistant can do it: `publish_document` returns a link anyone can open, `update_document` keeps the same link, and `get_analytics` reports views and comments.

Things I learned building it that may be useful to other server authors:
- Answering `initialize` and `tools/list` without a token, and returning a 401 only on `tools/call`, is what lets directory scanners and lazy-auth clients see your tools. The catch is the session: a client that connected anonymously has no session id when it comes back signed in, so the server has to mint one.
- Claude's connector review rejects server instructions that tell the model to call tools the user did not ask for. I had a "contribute back without being asked" line and took it out.
- A trailing full stop copied with the server URL breaks the connection after OAuth succeeds. I now accept `/mcp.`, `/mcp/` and friends.

Server: https://mcp.ilolink.com/mcp · Docs: https://ilolink.com/mcp · Free for one person.

Happy to answer questions about the OAuth and session parts.

---

## r/ClaudeAI or r/ClaudeCode

**Title:** Made a connector so Claude can turn what it writes into a shareable page

When Claude writes something worth sharing, I used to copy it into a doc. Now I say "publish this" and get a link. It works in Claude on the web and desktop as a custom connector, and in Claude Code with:

```
claude mcp add --transport http ilolink https://mcp.ilolink.com/mcp
```

There is also a plugin with three skills (`/plugin marketplace add wilsonbright/ilolink-mcp`). The page is unlisted by default, readers do not need an account, and you can ask Claude how many people opened it.

For teams there is a shared registry of skills and runbooks that every teammate's Claude can read, with admin approval on writes.

Free for one person (three documents). https://ilolink.com/mcp

What would you want it to publish that it cannot today?

---

## r/AI_Agents

**Title:** Where do your agents put their output? I built a publish step and a shared team memory

Two problems I kept hitting with coding and research agents:
1. The output is good and nobody sees it, because sharing is manual.
2. What one agent session figures out is gone by the next session, and every teammate's agent relearns it.

ilolink is an MCP server for both. Agents publish documents to links with read analytics, and read and write a team registry of skills, specs, runbooks and decisions. Writes can require a human's approval, since the registry is instructions other agents will act on.

It works with any client that supports remote MCP. Free for one person. https://ilolink.com/mcp

How are you handling the second problem today? Files in the repo, a wiki, something else?

---

## Product Hunt, DevHunt, Peerlist

Reuse `launch/product-hunt-2026-08-14/` (gallery and copy). Changes for an agents-first relaunch:

- **Tagline:** Give your agent a publish button and a team memory
- **First gallery image:** the `/mcp` connect section with the Cursor and VS Code buttons.
- **Maker comment:** the Show HN first comment above, shortened to four paragraphs.
- Product Hunt has its own MCP server (`mcp.producthunt.com/mcp`); from your client it can check launch readiness and open dates.

---

## Newsletter pitch (send from mcp@go.ilolink.com after your OK)

To: The Agentic Loop (PulseMCP), Latent Space, TLDR AI, Ben's Bites, Claude Digest. One email each, not a blast.

**Subject:** A remote MCP server that lets assistants publish what they write

Hi <name>,

ilolink is a hosted MCP server with one job most servers do not cover: the assistant publishes what it wrote as a link anyone can open, and can tell the user whether it was read. Teams also get a shared registry of skills and runbooks that every teammate's assistant reads, with human approval on writes.

It runs in Claude, ChatGPT, Cursor, VS Code, Codex and Gemini CLI from one URL, and is free for one person: https://ilolink.com/mcp

If it fits a tools section, I am glad to send anything you need.

Wilson
