/**
 * Reviewed public-document allowlist.
 *
 * Only artifacts named here may have their bodies bundled into the public viewer.
 * A skill that merely exists in `.agents/skills/` (for example after a source
 * restoration) is listed by catalog metadata only until it is reviewed and added
 * here AND to the literal glob patterns in `foundry.ts` (Vite requires literals).
 * Causality Gundam bodies are private and are never added here; they are served
 * only through the authenticated `/mcp` endpoint.
 */
export const PUBLIC_SKILL_DOCS = [
  "epistemic-reviewer",
  "event-spine-designer",
  "federation-contract-author",
  "knowledge-capture",
  "migration-author",
  "module-scaffolder",
  "provenance-guardian",
  "registry-designer",
  "security-reviewer",
  "skill-harvester",
  "system-architect",
  "witness-integrator",
] as const;

export const PUBLIC_TOOLING_DOCS = ["doctrine-linter", "skill-exporter", "validation"] as const;

export function isPublicSkillDoc(name: string): boolean {
  return (PUBLIC_SKILL_DOCS as readonly string[]).includes(name);
}
