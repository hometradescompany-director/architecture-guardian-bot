// Notifications module. Owns: notification_deliveries. Knows: members, loans.
import { EVENTS, type LoanshelfEvent } from "../../events/catalog";

export interface Mailer {
  send(to: string, subject: string, body: string): Promise<void>;
}

export interface BorrowerLookup {
  emailForLoan(loanId: string): Promise<string>;
}

async function remindLateBorrower(mailer: Mailer, lookup: BorrowerLookup, event: LoanshelfEvent) {
  const to = await lookup.emailForLoan(event.loanId);
  await mailer.send(
    to,
    "A tool you borrowed is due back",
    "Please return it to the shelf when you can.",
  );
}

export const SUBSCRIBERS = {
  [EVENTS.loanOverdueFlagged]: remindLateBorrower,
} as const;
