"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type {
  Account,
  Cents,
  MemberProfile,
  Transaction,
} from "@/types/banking";
import {
  DEMO_ACCOUNTS,
  DEMO_MEMBER,
  DEMO_TRANSACTIONS,
} from "./dashboardData";
import type { DashboardLocale } from "./dashboardI18n";

export type DashboardTheme = "light" | "dark";

export interface DisplayPreferences {
  showAvailableBalance: boolean;
  showMaskedNumbers: boolean;
}

const DEFAULT_DISPLAY_PREFERENCES: DisplayPreferences = {
  showAvailableBalance: true,
  showMaskedNumbers: true,
};

const STORAGE_KEY = "solarity-cu-portal-v4";
const INITIAL_LOAN_BALANCE_CENTS: Cents = 1482000;
const MAX_MOBILE_DEPOSIT_CENTS: Cents = 500000;

export interface ScheduledTransfer {
  id: string;
  fromAccountName: string;
  toAccountName: string;
  amountCents: Cents;
  frequency: string;
  nextDate: string;
}

const INITIAL_SCHEDULED_TRANSFERS: readonly ScheduledTransfer[] = [
  {
    id: "sch-1001",
    fromAccountName: "CHECKING",
    toAccountName: "Love3Apparel",
    amountCents: 25000,
    frequency: "Monthly",
    nextDate: "2027-01-01",
  },
];

export interface InternalTransferInput {
  fromAccountId: string;
  toAccountId: string;
  amountCents: Cents;
  memo?: string;
  frequency?: string;
  transferDate?: string;
}

export interface ExternalTransferInput {
  accountId: string;
  direction: "to-external" | "from-external";
  externalBankLabel: string;
  amountCents: Cents;
  memo?: string;
}

export interface BillPaymentInput {
  fromAccountId: string;
  payeeName: string;
  amountCents: Cents;
  deliverDate: string;
}

export interface LoanPaymentInput {
  fromAccountId: string;
  amountCents: Cents;
}

export type ActionOutcome =
  | { ok: true; referenceId: string }
  | { ok: false; error: string };

export interface MobileDepositInput {
  accountId: string;
  amountCents: Cents;
}

interface PersistedPortalState {
  member: MemberProfile;
  accounts: readonly Account[];
  transactions: readonly Transaction[];
  scheduledTransfers: readonly ScheduledTransfer[];
  loanBalanceCents: Cents;
  theme: DashboardTheme;
  locale: DashboardLocale;
  displayPreferences: DisplayPreferences;
}

interface DashboardDataContextValue {
  member: MemberProfile;
  accounts: readonly Account[];
  transactions: readonly Transaction[];
  scheduledTransfers: readonly ScheduledTransfer[];
  loanBalanceCents: Cents;
  theme: DashboardTheme;
  locale: DashboardLocale;
  displayPreferences: DisplayPreferences;
  activeAccountId: string;
  setActiveAccountId: (id: string) => void;
  setTheme: (theme: DashboardTheme) => void;
  toggleTheme: () => void;
  setLocale: (locale: DashboardLocale) => void;
  toggleLocale: () => void;
  toggleDisplayPreference: (key: keyof DisplayPreferences) => void;
  updateMemberProfile: (patch: { fullName: string; email: string }) => void;
  executeInternalTransfer: (input: InternalTransferInput) => ActionOutcome;
  executeExternalTransfer: (input: ExternalTransferInput) => ActionOutcome;
  executeBillPayment: (input: BillPaymentInput) => ActionOutcome;
  executeLoanPayment: (input: LoanPaymentInput) => ActionOutcome;
  cancelScheduledTransfer: (id: string) => void;
  submitMobileDeposit: (input: MobileDepositInput) => ActionOutcome;
  renameAccount: (
    accountId: string,
    newName: string
  ) => { ok: true } | { ok: false; error: string };
  moveAccount: (accountId: string, direction: "up" | "down") => void;
}

const DashboardDataContext = createContext<DashboardDataContextValue | null>(
  null
);

/**
 * Shared client-side banking state provider for all /dashboard routes.
 * Persists account balances, transactions, scheduled transfers, loan balance,
 * and profile edits in localStorage across page reloads.
 */
export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<MemberProfile>(DEMO_MEMBER);
  const [accounts, setAccounts] = useState<readonly Account[]>(DEMO_ACCOUNTS);
  const [transactions, setTransactions] =
    useState<readonly Transaction[]>(DEMO_TRANSACTIONS);
  const [scheduledTransfers, setScheduledTransfers] = useState<
    readonly ScheduledTransfer[]
  >(INITIAL_SCHEDULED_TRANSFERS);
  const [loanBalanceCents, setLoanBalanceCents] = useState<Cents>(
    INITIAL_LOAN_BALANCE_CENTS
  );
  const [theme, setThemeState] = useState<DashboardTheme>("light");
  const [locale, setLocaleState] = useState<DashboardLocale>("en");
  const [displayPreferences, setDisplayPreferences] =
    useState<DisplayPreferences>(DEFAULT_DISPLAY_PREFERENCES);
  const [activeAccountId, setActiveAccountId] = useState<string>(
    DEMO_ACCOUNTS[0]?.id ?? ""
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedPortalState>;
        if (parsed.member && typeof parsed.member.fullName === "string") {
          setMember(parsed.member);
        }
        if (Array.isArray(parsed.accounts) && parsed.accounts.length > 0) {
          setAccounts(parsed.accounts);
          setActiveAccountId(parsed.accounts[0]?.id ?? "");
        }
        if (Array.isArray(parsed.transactions)) {
          setTransactions(parsed.transactions);
        }
        if (Array.isArray(parsed.scheduledTransfers)) {
          setScheduledTransfers(parsed.scheduledTransfers);
        }
        if (
          typeof parsed.loanBalanceCents === "number" &&
          Number.isInteger(parsed.loanBalanceCents) &&
          parsed.loanBalanceCents >= 0
        ) {
          setLoanBalanceCents(parsed.loanBalanceCents);
        }
        if (parsed.theme === "dark" || parsed.theme === "light") {
          setThemeState(parsed.theme);
        }
        if (parsed.locale === "es" || parsed.locale === "en") {
          setLocaleState(parsed.locale);
        }
        if (
          parsed.displayPreferences &&
          typeof parsed.displayPreferences.showAvailableBalance === "boolean" &&
          typeof parsed.displayPreferences.showMaskedNumbers === "boolean"
        ) {
          setDisplayPreferences(parsed.displayPreferences);
        }
      }
    } catch {
      // Ignore corrupt or unavailable localStorage gracefully.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedPortalState = {
        member,
        accounts,
        transactions,
        scheduledTransfers,
        loanBalanceCents,
        theme,
        locale,
        displayPreferences,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully.
    }
  }, [
    hydrated,
    member,
    accounts,
    transactions,
    scheduledTransfers,
    loanBalanceCents,
    theme,
    locale,
    displayPreferences,
  ]);

  const setTheme = useCallback((next: DashboardTheme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const setLocale = useCallback((next: DashboardLocale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "es" : "en"));
  }, []);

  const toggleDisplayPreference = useCallback(
    (key: keyof DisplayPreferences) => {
      setDisplayPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    []
  );

  const updateMemberProfile = useCallback(
    (patch: { fullName: string; email: string }) => {
      setMember((prev) => ({
        ...prev,
        fullName: patch.fullName.trim() || prev.fullName,
        email: patch.email.trim() || prev.email,
      }));
    },
    []
  );

  const executeInternalTransfer = useCallback(
    (input: InternalTransferInput): ActionOutcome => {
      const {
        fromAccountId,
        toAccountId,
        amountCents,
        memo,
        frequency = "One time",
        transferDate = "2026-12-28",
      } = input;

      if (!fromAccountId || !toAccountId) {
        return {
          ok: false,
          error: "Please select both a source and destination account.",
        };
      }
      if (fromAccountId === toAccountId) {
        return {
          ok: false,
          error: "Source and destination accounts must be different.",
        };
      }
      if (!Number.isInteger(amountCents) || amountCents <= 0) {
        return {
          ok: false,
          error: "Please enter a valid positive USD amount.",
        };
      }

      const fromAccount = accounts.find((a) => a.id === fromAccountId);
      const toAccount = accounts.find((a) => a.id === toAccountId);

      if (!fromAccount || !toAccount) {
        return {
          ok: false,
          error: "One of the selected accounts could not be found.",
        };
      }
      if (amountCents > fromAccount.availableBalanceCents) {
        return {
          ok: false,
          error: "Insufficient available balance for this transfer.",
        };
      }

      const timestamp = Date.now();
      const referenceId = `TRF-${String(timestamp).slice(-6)}`;
      const occurredAt = new Date(timestamp).toISOString();
      const trimmedMemo = memo?.trim();

      const debitTxn: Transaction = {
        id: `txn-dr-${timestamp}`,
        accountId: fromAccount.id,
        description: trimmedMemo
          ? `Transfer to ${toAccount.name} – ${trimmedMemo}`
          : `Transfer to ${toAccount.name}`,
        merchant: "Internal Transfer",
        category: "transfer",
        type: "debit",
        status: "posted",
        amountCents,
        currency: "USD",
        occurredAt,
        reference: referenceId,
      };

      const creditTxn: Transaction = {
        id: `txn-cr-${timestamp}`,
        accountId: toAccount.id,
        description: trimmedMemo
          ? `Transfer from ${fromAccount.name} – ${trimmedMemo}`
          : `Transfer from ${fromAccount.name}`,
        merchant: "Internal Transfer",
        category: "transfer",
        type: "credit",
        status: "posted",
        amountCents,
        currency: "USD",
        occurredAt,
        reference: referenceId,
      };

      setAccounts((prev) =>
        prev.map((account) => {
          if (account.id === fromAccount.id) {
            return {
              ...account,
              balanceCents: account.balanceCents - amountCents,
              availableBalanceCents: account.availableBalanceCents - amountCents,
            };
          }
          if (account.id === toAccount.id) {
            return {
              ...account,
              balanceCents: account.balanceCents + amountCents,
              availableBalanceCents: account.availableBalanceCents + amountCents,
            };
          }
          return account;
        })
      );

      setTransactions((prev) => [creditTxn, debitTxn, ...prev]);

      if (frequency !== "One time") {
        setScheduledTransfers((prev) => [
          {
            id: `sch-${timestamp}`,
            fromAccountName: fromAccount.name,
            toAccountName: toAccount.name,
            amountCents,
            frequency,
            nextDate: transferDate,
          },
          ...prev,
        ]);
      }

      return { ok: true, referenceId };
    },
    [accounts]
  );

  const executeExternalTransfer = useCallback(
    (input: ExternalTransferInput): ActionOutcome => {
      const { accountId, direction, externalBankLabel, amountCents, memo } =
        input;

      if (!Number.isInteger(amountCents) || amountCents <= 0) {
        return {
          ok: false,
          error: "Enter a transfer amount greater than $0.00.",
        };
      }

      const account = accounts.find((a) => a.id === accountId);
      if (!account) {
        return { ok: false, error: "Selected account could not be found." };
      }

      if (
        direction === "to-external" &&
        amountCents > account.availableBalanceCents
      ) {
        return {
          ok: false,
          error: "Insufficient available balance for this external transfer.",
        };
      }

      const timestamp = Date.now();
      const referenceId = `ACH-${String(timestamp).slice(-6)}`;
      const trimmedMemo = memo?.trim();
      const isOutgoing = direction === "to-external";

      const txn: Transaction = {
        id: `txn-ext-${timestamp}`,
        accountId: account.id,
        description: trimmedMemo
          ? `${isOutgoing ? "External transfer to" : "External transfer from"} ${externalBankLabel} – ${trimmedMemo}`
          : `${isOutgoing ? "External transfer to" : "External transfer from"} ${externalBankLabel}`,
        merchant: externalBankLabel,
        category: "transfer",
        type: isOutgoing ? "debit" : "credit",
        status: isOutgoing ? "posted" : "pending",
        amountCents,
        currency: "USD",
        occurredAt: new Date(timestamp).toISOString(),
        reference: referenceId,
      };

      setAccounts((prev) =>
        prev.map((item) => {
          if (item.id !== account.id) return item;
          if (isOutgoing) {
            return {
              ...item,
              balanceCents: item.balanceCents - amountCents,
              availableBalanceCents: item.availableBalanceCents - amountCents,
            };
          }
          return {
            ...item,
            balanceCents: item.balanceCents + amountCents,
          };
        })
      );

      setTransactions((prev) => [txn, ...prev]);

      return { ok: true, referenceId };
    },
    [accounts]
  );

  const executeBillPayment = useCallback(
    (input: BillPaymentInput): ActionOutcome => {
      const { fromAccountId, payeeName, amountCents, deliverDate } = input;

      if (!Number.isInteger(amountCents) || amountCents <= 0) {
        return {
          ok: false,
          error: "Enter a payment amount greater than $0.00.",
        };
      }

      const account = accounts.find((a) => a.id === fromAccountId);
      if (!account) {
        return { ok: false, error: "Selected account could not be found." };
      }

      if (amountCents > account.availableBalanceCents) {
        return {
          ok: false,
          error: "Insufficient available balance for this bill payment.",
        };
      }

      const timestamp = Date.now();
      const referenceId = `BIL-${String(timestamp).slice(-6)}`;
      const txn: Transaction = {
        id: `txn-bill-${timestamp}`,
        accountId: account.id,
        description: `Bill Pay – ${payeeName}`,
        merchant: payeeName,
        category: "utilities",
        type: "debit",
        status: "posted",
        amountCents,
        currency: "USD",
        occurredAt: new Date(timestamp).toISOString(),
        reference: `${referenceId} (${deliverDate})`,
      };

      setAccounts((prev) =>
        prev.map((item) =>
          item.id === account.id
            ? {
                ...item,
                balanceCents: item.balanceCents - amountCents,
                availableBalanceCents: item.availableBalanceCents - amountCents,
              }
            : item
        )
      );

      setTransactions((prev) => [txn, ...prev]);

      return { ok: true, referenceId };
    },
    [accounts]
  );

  const executeLoanPayment = useCallback(
    (input: LoanPaymentInput): ActionOutcome => {
      const { fromAccountId, amountCents } = input;

      if (!Number.isInteger(amountCents) || amountCents <= 0) {
        return {
          ok: false,
          error: "Enter a loan payment greater than $0.00.",
        };
      }

      if (amountCents > loanBalanceCents) {
        return {
          ok: false,
          error: "Payment amount exceeds the remaining loan balance.",
        };
      }

      const account = accounts.find((a) => a.id === fromAccountId);
      if (!account) {
        return { ok: false, error: "Selected account could not be found." };
      }

      if (amountCents > account.availableBalanceCents) {
        return {
          ok: false,
          error: "Insufficient available balance for this loan payment.",
        };
      }

      const timestamp = Date.now();
      const referenceId = `LN-${String(timestamp).slice(-6)}`;
      const txn: Transaction = {
        id: `txn-loan-${timestamp}`,
        accountId: account.id,
        description: "Auto Loan Payment (••••2048)",
        merchant: "Solarity CU Lending",
        category: "transfer",
        type: "debit",
        status: "posted",
        amountCents,
        currency: "USD",
        occurredAt: new Date(timestamp).toISOString(),
        reference: referenceId,
      };

      setAccounts((prev) =>
        prev.map((item) =>
          item.id === account.id
            ? {
                ...item,
                balanceCents: item.balanceCents - amountCents,
                availableBalanceCents: item.availableBalanceCents - amountCents,
              }
            : item
        )
      );

      setLoanBalanceCents((prev) => prev - amountCents);
      setTransactions((prev) => [txn, ...prev]);

      return { ok: true, referenceId };
    },
    [accounts, loanBalanceCents]
  );

  const cancelScheduledTransfer = useCallback((id: string) => {
    setScheduledTransfers((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const submitMobileDeposit = useCallback(
    (input: MobileDepositInput): ActionOutcome => {
      const { accountId, amountCents } = input;

      if (!accountId) {
        return { ok: false, error: "Please select an account for deposit." };
      }
      if (!Number.isInteger(amountCents) || amountCents <= 0) {
        return {
          ok: false,
          error: "Enter a check amount greater than $0.00.",
        };
      }
      if (amountCents > MAX_MOBILE_DEPOSIT_CENTS) {
        return {
          ok: false,
          error:
            "Check amount exceeds the $5,000.00 daily mobile deposit limit.",
        };
      }

      const targetAccount = accounts.find((a) => a.id === accountId);
      if (!targetAccount) {
        return { ok: false, error: "Selected account could not be found." };
      }

      const timestamp = Date.now();
      const referenceId = `DEP-${String(timestamp).slice(-6)}`;
      const depositTxn: Transaction = {
        id: `txn-dep-${timestamp}`,
        accountId: targetAccount.id,
        description: "Mobile Check Deposit",
        merchant: "Mobile Deposit",
        category: "deposit",
        type: "credit",
        status: "pending",
        amountCents,
        currency: "USD",
        occurredAt: new Date(timestamp).toISOString(),
        reference: referenceId,
      };

      setAccounts((prev) =>
        prev.map((account) =>
          account.id === targetAccount.id
            ? {
                ...account,
                balanceCents: account.balanceCents + amountCents,
              }
            : account
        )
      );

      setTransactions((prev) => [depositTxn, ...prev]);

      return { ok: true, referenceId };
    },
    [accounts]
  );

  const renameAccount = useCallback(
    (
      accountId: string,
      newName: string
    ): { ok: true } | { ok: false; error: string } => {
      const trimmed = newName.trim();
      if (trimmed.length === 0) {
        return { ok: false, error: "Account nickname cannot be empty." };
      }
      if (trimmed.length > 40) {
        return {
          ok: false,
          error: "Account nickname must be 40 characters or fewer.",
        };
      }
      setAccounts((prev) =>
        prev.map((account) =>
          account.id === accountId
            ? { ...account, name: trimmed.toUpperCase() }
            : account
        )
      );
      return { ok: true };
    },
    []
  );

  const moveAccount = useCallback(
    (accountId: string, direction: "up" | "down") => {
      setAccounts((prev) => {
        const index = prev.findIndex((a) => a.id === accountId);
        if (index === -1) return prev;
        const targetIndex = direction === "up" ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= prev.length) return prev;

        const next = [...prev];
        const currentItem = next[index];
        const targetItem = next[targetIndex];
        if (!currentItem || !targetItem) return prev;
        next[index] = targetItem;
        next[targetIndex] = currentItem;
        return next;
      });
    },
    []
  );

  const value = useMemo<DashboardDataContextValue>(
    () => ({
      member,
      accounts,
      transactions,
      scheduledTransfers,
      loanBalanceCents,
      theme,
      locale,
      displayPreferences,
      activeAccountId,
      setActiveAccountId,
      setTheme,
      toggleTheme,
      setLocale,
      toggleLocale,
      toggleDisplayPreference,
      updateMemberProfile,
      executeInternalTransfer,
      executeExternalTransfer,
      executeBillPayment,
      executeLoanPayment,
      cancelScheduledTransfer,
      submitMobileDeposit,
      renameAccount,
      moveAccount,
    }),
    [
      member,
      accounts,
      transactions,
      scheduledTransfers,
      loanBalanceCents,
      theme,
      locale,
      displayPreferences,
      activeAccountId,
      setTheme,
      toggleTheme,
      setLocale,
      toggleLocale,
      toggleDisplayPreference,
      updateMemberProfile,
      executeInternalTransfer,
      executeExternalTransfer,
      executeBillPayment,
      executeLoanPayment,
      cancelScheduledTransfer,
      submitMobileDeposit,
      renameAccount,
      moveAccount,
    ]
  );

  return (
    <DashboardDataContext.Provider value={value}>
      {children}
    </DashboardDataContext.Provider>
  );
}

/**
 * Access shared dashboard accounts, transactions, and transfer actions.
 * Must be used inside DashboardDataProvider.
 */
export function useDashboardData(): DashboardDataContextValue {
  const context = useContext(DashboardDataContext);
  if (!context) {
    throw new Error(
      "useDashboardData must be used within a DashboardDataProvider."
    );
  }
  return context;
}
