# Directory requirements found on the open PRs (2026-12-01)

Swept every open PR/issue by `wilsonbright` (ilolink, Clema, Sortance): bot comments,
reviews, line comments and failing checks. Re-run the sweep: see "Re-check" below.

## Needs the owner (cannot be done by the agent)

| Venue | Requirement | Affects | How |
|---|---|---|---|
| casdoor/public-mcp-server-registry | **Sign the CLA** (CLA assistant). Legal agreement, GitHub OAuth sign-in. | ilolink #25, Clema #22 | https://cla-assistant.io/casdoor/public-mcp-server-registry?pullRequest=25 (one signature covers both PRs) |
| TensorBlock/awesome-mcp-servers | Maintainer asks merged submitters to star (a request, not a gate). | Sortance #6791, Clema #6899 merged; ilolink #7585 open | `gh api -X PUT /user/starred/TensorBlock/awesome-mcp-servers` (optional) |

## Fixed in this pass

| Venue | What was wrong | Fix |
|---|---|---|
| abordage/awesome-mcp #327 | Description over the 63-byte limit (95-byte README line). | Shortened to "Publish docs as links with analytics; team skill registry". CI green. |
| pathintegral-institute/mcpm.sh #609 | Qodo: MCPM can't do OAuth; Lucien button needs `args`. | Added `npm` install (`npx -y mcp-remote <url>`, OAuth in browser) + `http` install with `Authorization: Bearer ${ILOLINK_CONNECTOR_TOKEN}`. Validator passes. |
| pathintegral-institute/mcpm.sh #580 (Clema) | lint/test red: old CI ran Python 3.14; repo since pinned 3.11. | Updated branch from main; lint now passes. Same OAuth-only gap as ilolink, not yet fixed (Clema has no PAT path to offer). |
| AIAnytime/Awesome-MCP-Servers #824 | `review` check failed: their Gemini reviewer got a 503. | Empty commit to re-run. Not our bug. |
| punkpeye/awesome-remote-mcp-servers | Needs a Glama connector **and a page on our site linking to it**, plus a star (already starred). | Glama imported `com.ilolink/mcp`; added "Where it's listed" (Glama + registry links) to ilolink.com/mcp; PR #6780. |

## Re-check 2026-12-01 (evening)

- Sagargupta16 starred by owner: ilolink #655 and Clema #536 both auto-merged.
- mcpm.sh #609 (ilolink) and #580 (Clema): all checks green after fixes. AIAnytime #824: green after re-run.
- punkpeye #6780: labels `endpoint-ok`, `has-connector`; the back-link notice is posted on every new-server PR, already satisfied (ilolink.com/mcp links Glama, URL in PR body). Manual maintainer merge.
- casdoor #22/#25: `license/cla` still pending: CLA not signed yet.
- tolkonepiu #846 (Sortance): fixed 2026-12-03. Score minimum is gone; the check now requires `name` == `github_id`, no `homepage` field, no URLs in description. Re-applied on current main; checks green, CLEAN.
- MobinX #1496 (Sortance): closed because the maintainer added it directly (commit 4759d6f), so it is live.

## Not ours to fix / informational

- tolkonepiu/best-of-mcp-servers #846 (Sortance): fails "below minimum" project score (stars/contributors). ilolink #931 merged anyway.
- casdoor #22: Vercel check "Account is blocked" is the maintainer's Vercel, not us.
- nanbingxyz #147 (Clema): maintainer asked their bot to resolve conflicts; done, awaiting merge.

## Per-venue rules to remember

- CLA gate: casdoor. Star gates: Sagargupta16, punkpeye remote, toolsdk.
- Length gate: abordage (description ≤ 63 bytes for `owner/repo` names this long).
- Back-link gate: punkpeye remote (site page must link the Glama connector; put the URL in the PR body).
- AI reviewers (Qodo, CodeRabbit, Copilot) comment on mcpm.sh; answer real findings. CodeRabbit's blank-token note on #609 answered 2026-12-03 (installer-wide, out of scope).
- tolkonepiu/best-of-mcp-servers: new entries must have `name` equal to `github_id`, no `homepage`, no URLs in description (`.github/scripts/project_check.py`).
- punkpeye: bot posts a backlink notice on every new PR; the website must link to the Glama connector page and the PR body must name that page.
- checkmcp.dev: audits only servers whose `tools/list` it can call; OAuth-only servers get "could not audit" unless you reply with a test token or expose tools/list without auth.
- Langdock: lists only servers a Langdock customer asked for, and needs explicit permission to test.
- GitHub notification mail goes to wilson@blocksurvey.io (GitHub primary), not the connected wilson@blocksurvey.org inbox; the gh API sweep is the reliable source.

## Re-check

`gh search prs --author wilsonbright --state open` then per PR: `repos/{r}/issues/{n}/comments`,
`pulls/{n}/reviews`, `pulls/{n}/comments`, `gh pr checks`, labels.
