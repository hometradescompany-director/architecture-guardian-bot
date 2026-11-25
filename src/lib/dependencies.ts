/**
 * Dependency normalisation for catalog records.
 *
 * Canonical catalog JSON is never rewritten. Imported records may list dependencies
 * either as plain strings or as `{ kind, name, standing, note }` objects; this turns
 * both into one readable shape. Anything not stated stays "unknown" — no guessing.
 */
export interface NormalizedDependency {
  kind: string;
  name: string;
  standing: string;
  note?: string;
  /** Original shape, so the UI can say a value was inferred from a bare string. */
  shape: "string" | "object" | "unrecognised";
}

const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v.trim() : undefined);

export function normalizeDependency(raw: unknown): NormalizedDependency {
  if (typeof raw === "string") {
    return { kind: "unknown", name: raw.trim() || "unknown", standing: "unknown", shape: "string" };
  }
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const o = raw as Record<string, unknown>;
    const note = str(o["note"]);
    return {
      kind: str(o["kind"]) ?? "unknown",
      name: str(o["name"]) ?? "unknown",
      standing: str(o["standing"]) ?? "unknown",
      ...(note ? { note } : {}),
      shape: "object",
    };
  }
  return { kind: "unknown", name: "unknown", standing: "unknown", note: "unrecognised dependency record", shape: "unrecognised" };
}

export function normalizeDependencies(raw: unknown): NormalizedDependency[] {
  return Array.isArray(raw) ? raw.map(normalizeDependency) : [];
}
