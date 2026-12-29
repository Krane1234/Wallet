import type { ReactNode } from "react";

const DISCLOSURES = [
  {
    id: 1,
    text: (
      <>
        Annual Percentage Yield (APY) effective as of date shown; rates subject
        to change after account opening. $5 minimum to open; $0.01 minimum to
        earn APY. There are two ways to earn the advertised APY. Method 1: post
        and settle 20+ member-initiated transactions per month in a linked
        Solarity checking account. Method 2: post and settle 10+ member
        initiated transactions per month and keep at least $3,000 in the linked
        Solarity checking account each day of the month. If qualifications are
        not met, account will earn 0.05% APY. Limit one Solarity Savers account
        per membership; not available for businesses. Fees may reduce earnings.
      </>
    ),
  },
  {
    id: 2,
    text: (
      <>
        Annual Percentage Rate (APR) accurate as of date shown and subject to
        change. All loans subject to credit approval; rate, monthly payment, loan
        terms and cash-out options may vary based on credit. Not all applicants
        will qualify for a loan or the lowest rate shown. Rates subject to change.
        Car, truck and SUV offer valid on auto refinance only from other financial
        institutions and not available for new purchases; vehicle must be 2022
        model year or newer. Advertised APR is based on automatic payments from a
        Solarity checking account. Special terms and conditions apply. Minimum
        loan amount of $5,000.
      </>
    ),
  },
  {
    id: 3,
    text: (
      <>
        Annual Percentage Yield (APY) effective as of date shown. Fees may reduce
        earnings. Minimum to open is $5. Earn 3.05% APY on balances up to $10,000
        and 0.05% APY on balances over $10,000 when you settle and clear 20+ debit
        card purchases per month with a linked Solarity checking account and enroll
        in eStatements. If qualifications aren&apos;t met, all balances earn 0.05%
        APY. Minimum to earn APY is $0.01. Rates and terms subject to change after
        account opening. Limit of one Bonus Savings per checking account.
      </>
    ),
  },
  {
    id: 4,
    text: (
      <>
        Home equity product is available in Washington, Oregon and Idaho. The
        minimum loan amount is $20,000. The Annual Percentage Rate (APR) is a
        variable rate. Initial rate is based on loan amount, loan to value and
        credit history. Lowest rate requires automatic payment from a Solarity
        checking account. Not all applicants will qualify for the lowest rate. Your
        qualifying rate may adjust monthly and is based on the highest Prime Rate as
        published in{" "}
        <em>The Wall Street Journal</em> as of the date of any rate adjustment,
        plus or minus a margin. Under no circumstances will your annual percentage
        rate exceed 18.000% per annum. Property insurance required. Fees at account
        opening include a $175 processing fee and $150 document preparation fee.
        Closing costs range from $1,000–$4,400, depending on appraisal
        requirements. Offer subject to credit approval, which includes verification
        of application information and receipt of collateral documents. Not all
        applicants will qualify. Rates, terms, and conditions subject to change.
        Consult your tax advisor with any questions regarding tax advantages or
        deductibility of interest.
      </>
    ),
  },
] as const;

export interface ClosingSectionProps {
  children?: ReactNode;
}

/**
 * Full-width closing section (warm stone background #f0edeb) containing the
 * four legal/APY disclosure footnotes shown in the design.
 */
export function ClosingSection({ children }: ClosingSectionProps) {
  return (
    <section
      id="closing-section"
      aria-label="Legal disclosures and rate footnotes"
      className="w-full bg-[#f0edeb] py-12"
    >
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <ol className="list-none space-y-5">
          {DISCLOSURES.map((item) => (
            <li key={item.id} className="flex gap-2">
              <sup className="mt-0.5 shrink-0 text-[11px] font-bold text-text-primary leading-none">
                {item.id}
              </sup>
              <p className="text-xs font-normal leading-relaxed text-text-secondary">
                {item.text}
              </p>
            </li>
          ))}
        </ol>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
