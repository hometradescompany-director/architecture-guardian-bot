// Derived read. Nothing here is stored: lateness is computed from loans and loan_events.
import { EVENTS } from "../../events/catalog";
import { isOut, type Loan, type LoanEventLog } from "./index";

export async function listOverdueLoans(
  log: LoanEventLog,
  loans: Loan[],
  today: string,
): Promise<Loan[]> {
  const late: Loan[] = [];
  for (const loan of loans) {
    if (loan.dueOn < today && (await isOut(log, loan.id))) late.push(loan);
  }
  return late;
}

// Run by the daily job. Emits one flag per late loan; subscribers decide what to do.
export async function flagOverdue(log: LoanEventLog, loans: Loan[], today: string) {
  for (const loan of await listOverdueLoans(log, loans, today)) {
    await log.append({
      type: EVENTS.loanOverdueFlagged,
      loanId: loan.id,
      occurredAt: today,
      actorMemberId: null,
    });
  }
}
