"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  Plane,
} from "lucide-react";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { useDashboardData } from "./DashboardDataContext";

type SelfServiceTabId = "cards" | "stop-check" | "checks" | "travel";

interface TravelNotice {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
}

function resolveTab(raw: string | null): SelfServiceTabId {
  if (raw === "stop-check" || raw === "checks" || raw === "travel") return raw;
  return "cards";
}

function ToggleRow({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-semibold text-[#1c1c1e]">{label}</p>
        <p className="mt-0.5 text-xs font-normal text-[#4b5563]">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
          checked ? "bg-[#f47b34]" : "bg-slate-300"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

/**
 * Full-page Self-Service center (Card Management, Stop Check Payment,
 * Order Checks, Travel Notifications) with curved orange-to-white seam.
 */
export function SelfServicePageView() {
  const { accounts } = useDashboardData();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<SelfServiceTabId>(
    resolveTab(searchParams.get("tab"))
  );

  // Card controls
  const [cardLocked, setCardLocked] = useState(false);
  const [internationalEnabled, setInternationalEnabled] = useState(false);

  // Stop check
  const [stopAccountId, setStopAccountId] = useState(accounts[0]?.id ?? "");
  const [checkNumber, setCheckNumber] = useState("");
  const [checkPayee, setCheckPayee] = useState("");
  const [stopConfirmation, setStopConfirmation] = useState<string | null>(null);

  // Order checks
  const [checkStyle, setCheckStyle] = useState("Classic Solarity Single");
  const [orderConfirmation, setOrderConfirmation] = useState<string | null>(
    null
  );

  // Travel notices
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("2027-01-10");
  const [endDate, setEndDate] = useState("2027-01-18");
  const [travelNotices, setTravelNotices] = useState<readonly TravelNotice[]>(
    []
  );

  const stopAccountSelectId = useId();
  const checkNumberId = useId();
  const checkPayeeId = useId();
  const checkStyleId = useId();
  const destinationId = useId();
  const startDateId = useId();
  const endDateId = useId();

  function handleStopCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkNumber.trim()) return;
    setStopConfirmation(
      `Stop-payment request submitted for check #${checkNumber.trim()}. Confirmation emailed shortly.`
    );
    setCheckNumber("");
    setCheckPayee("");
  }

  function handleOrderChecks(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrderConfirmation(
      `Check order confirmed for "${checkStyle}". Estimated delivery: 5–7 business days.`
    );
  }

  function handleAddTravelNotice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = destination.trim();
    if (!trimmed) return;
    setTravelNotices((prev) => [
      {
        id: `trv-${Date.now()}`,
        destination: trimmed,
        startDate,
        endDate,
      },
      ...prev,
    ]);
    setDestination("");
  }

  return (
    <DashboardScenicShell mobileTitle="Self-Service" activeMobileTab="menu">
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">Self-Service</h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Manage your debit card, stop check payments, order checks, and add
              travel notifications.
            </p>
          </div>
        </section>

        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="w-full border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Self-service sections"
              className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
            >
              {(
                [
                  { id: "cards", label: "Card Management" },
                  { id: "stop-check", label: "Stop Check Payment" },
                  { id: "checks", label: "Order Checks" },
                  { id: "travel", label: "Travel Notifications" },
                ] as const
              ).map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer whitespace-nowrap border-b-[3px] px-3 py-3 text-[13px] font-normal transition-colors sm:px-4 sm:py-4 sm:text-[14px] ${
                      isActive
                        ? "border-[#d97736] text-[#c46326]"
                        : "border-transparent text-[#4b5563] hover:text-[#1c1c1e]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1080px] px-5 py-6 sm:px-8 lg:px-10">
            <div className="max-w-[820px]">
              {activeTab === "cards" && (
                <div>
                  <div className="mb-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <CreditCard
                      className="h-6 w-6 shrink-0 text-[#c46326]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#1c1c1e]">
                        Solarity Debit Card (••••7392)
                      </p>
                      <p className="text-xs font-normal text-[#4b5563]">
                        Status:{" "}
                        <span
                          className={
                            cardLocked
                              ? "font-semibold text-red-700"
                              : "font-semibold text-emerald-700"
                          }
                        >
                          {cardLocked ? "Temporarily locked" : "Active"}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-200">
                    <ToggleRow
                      label="Lock debit card"
                      description="Pause new purchases and ATM withdrawals immediately."
                      checked={cardLocked}
                      onToggle={() => setCardLocked((prev) => !prev)}
                    />
                    <ToggleRow
                      label="Allow international purchases"
                      description="Enable card transactions outside the United States."
                      checked={internationalEnabled}
                      onToggle={() => setInternationalEnabled((prev) => !prev)}
                    />
                  </div>
                </div>
              )}

              {activeTab === "stop-check" && (
                <form onSubmit={handleStopCheck} className="space-y-4">
                  {stopConfirmation && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-normal text-emerald-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{stopConfirmation}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={stopAccountSelectId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Account
                      </label>
                      <select
                        id={stopAccountSelectId}
                        value={stopAccountId}
                        onChange={(e) => setStopAccountId(e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                      >
                        {accounts.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name} ({a.accountNumberMasked})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor={checkNumberId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Check number
                      </label>
                      <input
                        id={checkNumberId}
                        type="text"
                        required
                        value={checkNumber}
                        onChange={(e) => setCheckNumber(e.target.value)}
                        placeholder="e.g. 1042"
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={checkPayeeId}
                      className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                    >
                      Payee (optional)
                    </label>
                    <input
                      id={checkPayeeId}
                      type="text"
                      value={checkPayee}
                      onChange={(e) => setCheckPayee(e.target.value)}
                      placeholder="Who was the check written to?"
                      className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] placeholder:text-slate-400"
                    />
                  </div>

                  <div className="flex justify-end border-t border-slate-200 pt-5">
                    <button
                      type="submit"
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                    >
                      Submit stop payment
                    </button>
                  </div>
                </form>
              )}

              {activeTab === "checks" && (
                <form onSubmit={handleOrderChecks} className="space-y-4">
                  {orderConfirmation && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-normal text-emerald-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{orderConfirmation}</span>
                    </div>
                  )}

                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <BookOpen
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#c46326]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="text-xs font-normal text-[#4b5563]">
                      <p className="text-sm font-semibold text-[#1c1c1e]">
                        Delivery address
                      </p>
                      <p className="mt-0.5">
                        P.O. Box 4200, Solarity, WA 98901-4200
                      </p>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={checkStyleId}
                      className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                    >
                      Check style
                    </label>
                    <select
                      id={checkStyleId}
                      value={checkStyle}
                      onChange={(e) => setCheckStyle(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                    >
                      <option value="Classic Solarity Single">
                        Classic Solarity Single (120 checks)
                      </option>
                      <option value="Classic Solarity Duplicate">
                        Classic Solarity Duplicate (100 checks)
                      </option>
                      <option value="Scenic Northwest Series">
                        Scenic Northwest Series (120 checks)
                      </option>
                    </select>
                  </div>

                  <div className="flex justify-end border-t border-slate-200 pt-5">
                    <button
                      type="submit"
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                    >
                      Place check order
                    </button>
                  </div>
                </form>
              )}

              {activeTab === "travel" && (
                <div className="space-y-6">
                  <form onSubmit={handleAddTravelNotice} className="space-y-4">
                    <div>
                      <label
                        htmlFor={destinationId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Destination
                      </label>
                      <input
                        id={destinationId}
                        type="text"
                        required
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Seattle, WA or Vancouver, BC"
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] placeholder:text-slate-400"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={startDateId}
                          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                        >
                          Departure date
                        </label>
                        <input
                          id={startDateId}
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={endDateId}
                          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                        >
                          Return date
                        </label>
                        <input
                          id={endDateId}
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                      >
                        <Plane className="h-4 w-4" aria-hidden="true" />
                        Add travel notice
                      </button>
                    </div>
                  </form>

                  {travelNotices.length > 0 && (
                    <ul className="divide-y divide-slate-200 border-t border-slate-200">
                      {travelNotices.map((item) => (
                        <li
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                        >
                          <span className="font-semibold text-[#1c1c1e]">
                            {item.destination}
                          </span>
                          <span className="text-xs font-normal text-[#6b7280]">
                            {item.startDate} to {item.endDate}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardScenicShell>
  );
}
