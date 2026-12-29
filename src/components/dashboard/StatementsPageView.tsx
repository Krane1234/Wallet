"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { FileCheck2, FileText } from "lucide-react";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { StatementPreviewModal } from "./StatementPreviewModal";

type StatementsTabId = "view" | "manage" | "year-end";

const MONTHLY_STATEMENTS = [
  { id: "stmt-2026-12", title: "December 2026 Statement", date: "Dec 27, 2026" },
  { id: "stmt-2026-11", title: "November 2026 Statement", date: "Nov 28, 2026" },
  { id: "stmt-2026-10", title: "October 2026 Statement", date: "Oct 29, 2026" },
  { id: "stmt-2026-09", title: "September 2026 Statement", date: "Sep 28, 2026" },
] as const;

const YEAR_END_DOCS = [
  { id: "tax-1099-int", title: "Form 1099-INT (2026)", date: "Estimated Jan 31, 2027" },
  { id: "tax-summary", title: "Annual Interest & Fee Summary (2026)", date: "Dec 28, 2026" },
] as const;

function resolveTab(raw: string | null): StatementsTabId {
  if (raw === "manage" || raw === "year-end") return raw;
  return "view";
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
 * Full-page eStatements & Year End Information view with curved top edge.
 */
export function StatementsPageView() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<StatementsTabId>(
    resolveTab(searchParams.get("tab"))
  );
  const [paperlessEnabled, setPaperlessEnabled] = useState(true);
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true);
  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    date: string;
  } | null>(null);

  return (
    <DashboardScenicShell mobileTitle="eStatements" activeMobileTab="menu">
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Statements &amp; Documents
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              View monthly eStatements, manage paperless delivery, and access
              year-end tax forms.
            </p>
          </div>
        </section>

        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="w-full border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Statements and documents sections"
              className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
            >
              {(
                [
                  { id: "view", label: "View eStatements" },
                  { id: "manage", label: "Manage eStatements" },
                  { id: "year-end", label: "Year End Information" },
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
              {activeTab === "view" && (
                <ul className="divide-y divide-slate-200">
                  {MONTHLY_STATEMENTS.map((doc) => (
                    <li
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <FileText
                          className="h-5 w-5 shrink-0 text-[#c46326]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#1c1c1e]">
                            {doc.title}
                          </p>
                          <p className="text-xs font-normal text-[#6b7280]">
                            Issued {doc.date}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewDoc({ title: doc.title, date: doc.date })
                        }
                        className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                      >
                        View PDF
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "manage" && (
                <div className="divide-y divide-slate-200">
                  <ToggleRow
                    label="Paperless eStatements"
                    description="Receive monthly statements digitally instead of by mail."
                    checked={paperlessEnabled}
                    onToggle={() => setPaperlessEnabled((prev) => !prev)}
                  />
                  <ToggleRow
                    label="Email notification when ready"
                    description="Send an email notice each time a new statement posts."
                    checked={emailAlertsEnabled}
                    onToggle={() => setEmailAlertsEnabled((prev) => !prev)}
                  />
                </div>
              )}

              {activeTab === "year-end" && (
                <ul className="divide-y divide-slate-200">
                  {YEAR_END_DOCS.map((doc) => (
                    <li
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <FileCheck2
                          className="h-5 w-5 shrink-0 text-[#c46326]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#1c1c1e]">
                            {doc.title}
                          </p>
                          <p className="text-xs font-normal text-[#6b7280]">
                            {doc.date}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewDoc({ title: doc.title, date: doc.date })
                        }
                        className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                      >
                        Preview
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {previewDoc && (
        <StatementPreviewModal
          title={previewDoc.title}
          date={previewDoc.date}
          onClose={() => setPreviewDoc(null)}
        />
      )}
    </DashboardScenicShell>
  );
}
