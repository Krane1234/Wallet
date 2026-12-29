import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEMO_ACCOUNTS,
  DEMO_TRANSACTIONS,
} from "../../components/dashboard/dashboardData.ts";

describe("Love3Apparel business account reconciliation", () => {
  const businessAccount = DEMO_ACCOUNTS.find((a) => a.id === "acct-savings-001");
  const businessTxns = DEMO_TRANSACTIONS.filter(
    (t) => t.accountId === "acct-savings-001"
  );

  it("has a balance and available balance of $352,025.00", () => {
    assert.ok(businessAccount, "Expected acct-savings-001 to exist");
    assert.equal(businessAccount.balanceCents, 35202500);
    assert.equal(businessAccount.availableBalanceCents, 35202500);
  });

  it("reconciles posted credits minus debits to exactly $352,025.00", () => {
    const credits = businessTxns.filter((t) => t.type === "credit");
    const debits = businessTxns.filter((t) => t.type === "debit");

    assert.equal(credits.length, 7);
    assert.equal(debits.length, 6);

    const totalCredits = credits.reduce((sum, t) => sum + t.amountCents, 0);
    const totalDebits = debits.reduce((sum, t) => sum + t.amountCents, 0);

    assert.equal(totalCredits, 46072500);
    assert.equal(totalDebits, 10870000);
    assert.equal(totalCredits - totalDebits, 35202500);
    assert.equal(totalCredits - totalDebits, businessAccount?.balanceCents);
  });

  it("orders business transactions newest-first", () => {
    for (let i = 1; i < businessTxns.length; i += 1) {
      const prev = Date.parse(businessTxns[i - 1]?.occurredAt ?? "");
      const curr = Date.parse(businessTxns[i]?.occurredAt ?? "");
      assert.ok(
        prev > curr,
        `Expected ${businessTxns[i - 1]?.id} to be newer than ${businessTxns[i]?.id}`
      );
    }
  });
});
