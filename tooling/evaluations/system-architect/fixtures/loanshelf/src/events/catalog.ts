// Every event Loanshelf emits. Add here before emitting anywhere.
export const EVENTS = {
  loanCheckedOut: "loan.checked_out",
  loanReturned: "loan.returned",
  loanOverdueFlagged: "loan.overdue_flagged",
  conditionReported: "condition.reported",
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

export interface LoanshelfEvent {
  id: string;
  type: EventName;
  loanId: string;
  occurredAt: string;
  actorMemberId: string | null;
}
