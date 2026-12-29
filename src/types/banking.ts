/**
 * Supported currency codes for Solarity CU.
 */
export type CurrencyCode = "USD";

/**
 * Monetary amount represented as an integer count of minor units (cents).
 * Example: $12.50 is represented as 1250.
 */
export type Cents = number;

export type AccountType = "checking" | "savings" | "business" | "credit";

export type AccountStatus = "active" | "frozen" | "closed";

/**
 * Represents a member's banking account.
 * Interest rates use basis points (1% = 100 bps) to stay integer-safe.
 */
export interface Account {
  id: string;
  name: string;
  accountNumberMasked: string;
  type: AccountType;
  status: AccountStatus;
  currency: CurrencyCode;
  balanceCents: Cents;
  availableBalanceCents: Cents;
  apyBps?: number;
}

export type TransactionType = "debit" | "credit";

export type TransactionStatus = "posted" | "pending" | "failed";

export type TransactionCategory =
  | "transfer"
  | "deposit"
  | "groceries"
  | "utilities"
  | "dining"
  | "shopping"
  | "income"
  | "fees"
  | "other";

/**
 * Represents a single account ledger entry.
 * `amountCents` is always positive; `type` indicates inflow ("credit") or outflow ("debit").
 */
export interface Transaction {
  id: string;
  accountId: string;
  description: string;
  merchant: string;
  category: TransactionCategory;
  type: TransactionType;
  status: TransactionStatus;
  amountCents: Cents;
  currency: CurrencyCode;
  occurredAt: string;
  reference?: string;
}

/**
 * Request payload for transferring funds between two accounts.
 * `idempotencyKey` prevents accidental duplicate submissions.
 */
export interface TransferRequest {
  fromAccountId: string;
  toAccountId: string;
  amountCents: Cents;
  memo?: string;
  idempotencyKey: string;
}

/**
 * Result returned after processing a transfer request.
 */
export type TransferResult =
  | {
      ok: true;
      transferId: string;
      fromAccount: Account;
      toAccount: Account;
      debitTransaction: Transaction;
      creditTransaction: Transaction;
    }
  | {
      ok: false;
      error: string;
    };

export type AnnouncementVariant = "slate" | "amber" | "teal";

/**
 * Expandable top-of-page notice banner shown on public pages.
 */
export interface Announcement {
  id: string;
  title: string;
  details: string;
  variant: AnnouncementVariant;
  actionLabel?: string;
  actionHref?: string;
}

/**
 * Authenticated member profile for the demo portal session.
 */
export interface MemberProfile {
  id: string;
  fullName: string;
  email: string;
  memberSinceYear: number;
  isDemoSession: true;
}
