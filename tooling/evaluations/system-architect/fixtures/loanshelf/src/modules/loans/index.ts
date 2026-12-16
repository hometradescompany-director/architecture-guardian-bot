// Loans module. Owns: loans, loan_events. Knows: members, tools.
import { EVENTS, type LoanshelfEvent } from "../../events/catalog";

export interface Loan {
  id: string;
  memberId: string;
  toolId: string;
  dueOn: string;
}

export interface LoanEventLog {
  append(event: Omit<LoanshelfEvent, "id">): Promise<LoanshelfEvent>;
  forLoan(loanId: string): Promise<LoanshelfEvent[]>;
}

export function checkOut(log: LoanEventLog, loan: Loan, at: string) {
  return log.append({
    type: EVENTS.loanCheckedOut,
    loanId: loan.id,
    occurredAt: at,
    actorMemberId: loan.memberId,
  });
}

export function giveBack(log: LoanEventLog, loan: Loan, at: string) {
  return log.append({
    type: EVENTS.loanReturned,
    loanId: loan.id,
    occurredAt: at,
    actorMemberId: loan.memberId,
  });
}

export async function isOut(log: LoanEventLog, loanId: string): Promise<boolean> {
  const events = await log.forLoan(loanId);
  return !events.some((event) => event.type === EVENTS.loanReturned);
}
