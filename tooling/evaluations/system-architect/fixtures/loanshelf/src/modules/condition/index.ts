// Condition module. Owns: tool_condition_reports. Knows: tools, loan_events.
export type Grade = "good" | "worn" | "damaged" | "unusable";

export interface ConditionReport {
  toolId: string;
  loanEventId: string | null;
  grade: Grade;
  note: string | null;
  reportedAt: string;
}

export interface ConditionStore {
  insert(report: ConditionReport): Promise<void>;
  latestFor(toolId: string): Promise<ConditionReport | null>;
}

// Called by the desk when a tool is handed back.
export function recordConditionOnReturn(store: ConditionStore, report: ConditionReport) {
  return store.insert(report);
}

export async function needsRepair(store: ConditionStore, toolId: string): Promise<boolean> {
  const latest = await store.latestFor(toolId);
  return latest !== null && (latest.grade === "damaged" || latest.grade === "unusable");
}
