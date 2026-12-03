// Agent Skills discovery index (agentskills.io discovery 0.2.0).
// Contents: lib/mcp/agent-skills.generated.ts (scripts/gen-agent-skills.mjs).
import { AGENT_SKILLS } from "@/lib/mcp/agent-skills.generated";
import { DISCOVERY_HEADERS } from "@/lib/mcp/server-card";

export const dynamic = "force-static";

export function GET() {
  const index = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: AGENT_SKILLS.map((s) => ({
      name: s.name,
      type: "skill-md",
      description: s.description,
      url: `/.well-known/agent-skills/${s.name}/SKILL.md`,
      digest: s.digest,
    })),
  };
  return new Response(JSON.stringify(index, null, 2), {
    headers: { ...DISCOVERY_HEADERS, "content-type": "application/json" },
  });
}
