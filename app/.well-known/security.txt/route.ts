// RFC 9116. Contact is the public report page because abuse@ilolink.com has no
// mail route yet (listing/HANDOFF.md); switch to mailto: once it does.
export const dynamic = "force-static";

// RFC 9116 requires Expires, and recommends under a year ahead.
const EXPIRES = "2027-12-01T00:00:00.000Z";

export function GET() {
  const body = [
    "Contact: https://ilolink.com/report",
    `Expires: ${EXPIRES}`,
    "Preferred-Languages: en",
    "Canonical: https://ilolink.com/.well-known/security.txt",
    "Policy: https://github.com/wilsonbright/ilolink-mcp/blob/main/SECURITY.md",
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400" },
  });
}
