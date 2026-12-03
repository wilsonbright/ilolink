// The public face of the MCP connector.
//
// WHY THIS PAGE EXISTS: /connect has always been the connector page, but it
// redirects signed-out visitors to /signin and carries robots:{index:false}, so
// it can neither be found nor read by anyone deciding whether to sign up. The
// result was a shipped, working MCP server that no public page on the site
// mentioned — `grep -i mcp app/(marketing)` returned nothing across ~60 pages.
//
// This page is the marketing half: what the connector is, how to add it in each
// client, and what the assistant can then do. /connect stays the doing half —
// it shows the connector URL for the signed-in user and mints tokens — and the
// two link to each other.

import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, article, howTo } from "@/lib/seo/jsonld";
import {
  CLIENTS,
  CONNECTOR_URL,
  FAQ,
  REPO_SLUG,
  SKILLS_COMMAND,
  TOOL_GROUPS,
} from "@/lib/mcp/clients";
import { MCP_REGISTRY_NAME, MCP_REPO, MCP_URL } from "@/lib/mcp/server-card";
import { REFERENCE } from "@/lib/seo/site";
import { CopyField } from "@/app/(app)/connect/copy-field";
import {
  Article,
  Breadcrumbs,
  PageHeader,
  Callout,
  Faq,
  Cta,
  RelatedLinks,
} from "../_components/content";

// The connector URL is hardcoded in lib/mcp/server-card.ts rather than read
// from env(): this page is static marketing, and the worker's route is a custom
// domain (mcp-worker/wrangler.jsonc), so the string is right for every visitor.
// /connect renders the env-derived value for the rare non-production origin.
//
// Client guides, tool groups and FAQ live in lib/mcp/clients.ts so this page,
// its JSON-LD, /mcp.md and /llms.txt are rendered from one source.

export const metadata: Metadata = {
  title: "ilolink MCP server — connect Claude, ChatGPT, Cursor, VS Code, Codex & Gemini",
  description:
    "Add ilolink's remote MCP server to Claude, ChatGPT, Cursor, VS Code, Codex or Gemini CLI: publish docs as live links and share your team's skills and runbooks.",
  // The Markdown alternate (/mcp.md) is advertised in a Link header
  // (next.config.ts) so this stays the single-line canonical the SEO suite checks.
  alternates: { canonical: "/mcp" },
};

export default function Page() {
  return (
    <Article>
      <JsonLd
        data={[
          article({
            path: "/mcp",
            headline: "ilolink MCP server — connect Claude, ChatGPT, Cursor, VS Code, Codex & Gemini",
            description:
              "How to add ilolink as a remote MCP server in Claude, Claude Code, ChatGPT, Cursor, VS Code, Codex and Gemini CLI, and what the assistant can do once connected.",
            datePublished: "2026-08-12",
            dateModified: "2026-12-03",
          }),
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "ilolink MCP server",
            alternateName: MCP_REGISTRY_NAME,
            applicationCategory: "DeveloperApplication",
            applicationSubCategory: "Model Context Protocol server",
            operatingSystem: "Any (remote, Streamable HTTP)",
            url: "https://ilolink.com/mcp",
            downloadUrl: MCP_URL,
            installUrl: MCP_URL,
            codeRepository: MCP_REPO,
            description:
              "Remote MCP server: publish documents to shareable links with read analytics, and share a team registry of agent skills, specs, plans and runbooks.",
            featureList: TOOL_GROUPS.flatMap((g) => g.tools.map((t) => t.name)),
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@type": "Organization", name: "ilolink", url: "https://ilolink.com" },
          },
          howTo({
            name: "Connect an AI assistant to ilolink over MCP",
            description:
              "Add ilolink as a remote MCP connector so your assistant can publish documents and use your team's shared artifact registry.",
            steps: CLIENTS.flatMap((c) =>
              c.steps.map((s) => ({
                name: `${c.name}: ${s.name}`,
                text: s.text,
              })),
            ),
          }),
        ]}
      />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "MCP connector", path: "/mcp" },
        ]}
      />
      <PageHeader
        eyebrow="One connector, both halves"
        title="ilolink’s MCP server"
        lead={
          <>
            Add ilolink as a connector in Claude, ChatGPT, Cursor, VS Code,
            Codex or Gemini CLI, and your assistant can publish what it just
            made as a live page and get
            the link back — and read and write the specs, skills and runbooks
            your whole team&rsquo;s assistants share. One connection, no
            copy-paste, no API key.
          </>
        }
      />

      <section>
        <h2 className="text-2xl font-extrabold text-ink">
          What MCP is, in one paragraph
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          MCP — the Model Context Protocol — is how an AI assistant talks to a
          service it doesn&rsquo;t have built in. You add a connector once; from
          then on the assistant can call that service&rsquo;s tools during a
          normal conversation. ilolink&rsquo;s connector is a remote one, so
          there is nothing to install and nothing running on your machine. It
          authenticates with OAuth, the same way you would sign in to any other
          app, and this is the whole of the setup:
        </p>
        {/* A button rather than a URL sitting in a sentence. The one time this
            was prose, someone selected the sentence's full stop along with the
            address and spent four attempts connecting to `/mcp.` — OAuth
            succeeds against a bad path and only the transport call fails, so
            the assistant reports "connected", then "Disconnected". Same fix as
            app/(app)/connect/copy-field.tsx, which is the component reused. */}
        <div className="mt-4">
          <CopyField value={CONNECTOR_URL} label="the connector URL" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-ink">
          Connecting, per assistant
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Every client uses the same URL and the same approval screen. The only
          thing that differs is where the setting lives.
        </p>

        <div className="mt-8 space-y-10">
          {CLIENTS.map((c) => (
            <div key={c.name}>
              <h3 id={c.id} className="text-lg font-extrabold text-ink">
                {c.name}
              </h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{c.blurb}</p>
              {c.installLink && (
                // A custom URL scheme (cursor://, vscode:), so a plain anchor:
                // next/link would try to route it client-side.
                <a
                  href={c.installLink.href}
                  className="mt-3 inline-flex items-center bg-accent px-4 py-2 text-sm font-extrabold text-canvas transition-colors duration-150 hover:bg-accent-strong"
                >
                  {c.installLink.label}
                </a>
              )}
              <ol className="mt-4 space-y-3">
                {c.steps.map((s, i) => (
                  <li key={s.name} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-0.5 flex size-6 shrink-0 items-center justify-center bg-accent-soft text-xs font-extrabold text-accent-strong"
                    >
                      {i + 1}
                    </span>
                    <span className="leading-relaxed text-ink-soft">
                      <span className="font-semibold text-ink">{s.name}.</span>{" "}
                      {s.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <Callout title="Assistants that can't do OAuth">
          Some tools let you set an <code>Authorization</code> header by hand
          but have no OAuth support. For those, create a connector token on{" "}
          <Link href="/connect" className="text-accent-strong hover:underline">
            your connect page
          </Link>{" "}
          and pass it as a bearer token. Claude and ChatGPT don&rsquo;t need
          this — use the URL above.
        </Callout>

        <div className="mt-10">
          <h3 id="skills" className="text-lg font-extrabold text-ink">
            Agent skills, for any skills-aware assistant
          </h3>
          <p className="mt-1.5 leading-relaxed text-ink-soft">
            ilolink&rsquo;s three skills (publishing, the team registry, and
            contributing back) install into Claude Code, Codex, Cursor, Gemini
            CLI and other agents that read <code>SKILL.md</code> files:
          </p>
          <div className="mt-4">
            <CopyField value={SKILLS_COMMAND} label="the install command" />
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-ink">
          What your assistant can do once it&rsquo;s connected
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          You never call these by name. You say &ldquo;publish this as an
          ilolink page&rdquo; or &ldquo;check the team registry first&rdquo; and
          the assistant picks the tool.
        </p>

        <div className="mt-8 space-y-10">
          {TOOL_GROUPS.map((g) => (
            <div key={g.heading}>
              <h3 className="text-lg font-extrabold text-ink">{g.heading}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{g.intro}</p>
              <dl className="mt-4 divide-y divide-hairline border-t-2 border-divider">
                {g.tools.map((t) => (
                  <div key={t.name} className="py-3 sm:flex sm:gap-6">
                    <dt className="shrink-0 font-mono text-sm text-accent-strong sm:w-52">
                      {t.name}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-soft sm:mt-0">
                      {t.does}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-ink">
          What the connection can and can&rsquo;t reach
        </h2>
        <ul className="mt-4 space-y-3 leading-relaxed text-ink-soft">
          <li>
            <span className="font-semibold text-ink">One teamspace, for life.</span>{" "}
            You choose it when you approve the connection, and it never moves.
            Connect again to use a different one.
          </li>
          <li>
            <span className="font-semibold text-ink">
              Membership is checked every call.
            </span>{" "}
            Not once at approval — on every request, against the live
            membership table.
          </li>
          <li>
            <span className="font-semibold text-ink">
              Published documents default to unlisted.
            </span>{" "}
            The link works; search engines are told to stay away and previews
            don&rsquo;t quote the text.
          </li>
          <li>
            <span className="font-semibold text-ink">
              Your team can require review.
            </span>{" "}
            Turn it on and a member&rsquo;s registry write becomes a proposal an
            admin approves, rather than instructions every assistant starts
            reading immediately.
          </li>
        </ul>
      </section>

      {/* Directory back-links. Some MCP lists (punkpeye/awesome-remote-mcp-servers)
          only accept a server whose own site links to its Glama connector page. */}
      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-ink">Where it&rsquo;s listed</h2>
        <ul className="mt-4 space-y-2 leading-relaxed text-ink-soft">
          <li>
            <a
              href="https://registry.modelcontextprotocol.io/v0/servers?search=com.ilolink"
              className="text-accent-strong hover:underline"
            >
              Official MCP Registry
            </a>{" "}
            as <code>com.ilolink/mcp</code>
          </li>
          <li>
            <a
              href="https://glama.ai/mcp/connectors/com.ilolink/mcp"
              className="text-accent-strong hover:underline"
            >
              Glama MCP connectors
            </a>
          </li>
          <li>
            Server card at{" "}
            <a
              href={`${MCP_URL}/server-card`}
              className="text-accent-strong hover:underline"
            >
              {`${MCP_URL}/server-card`}
            </a>
          </li>
          <li>
            Client configs, the Claude Code plugin and skills in{" "}
            <a
              href={MCP_REPO}
              className="text-accent-strong hover:underline"
            >
              {REPO_SLUG} on GitHub
            </a>
          </li>
        </ul>
      </section>

      <Faq items={FAQ} />

      <Cta
        label="Connect an assistant"
        href="/connect"
        sub="Sign in, copy the connector URL, and pick the teamspace it may write to."
      />

      <RelatedLinks
        links={[
          REFERENCE.pricing,
          REFERENCE.faq,
          {
            path: "/t",
            title: "Teamspaces & the artifact registry",
            blurb:
              "Where the skills, specs and runbooks your assistants read actually live.",
          },
          REFERENCE.useCases,
        ]}
      />
    </Article>
  );
}
