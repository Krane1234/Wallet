"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, MessageSquare, PhoneCall } from "lucide-react";
import { DashboardScenicShell } from "./DashboardScenicShell";

const FAQS = [
  {
    id: "faq-deposit",
    question: "What is the daily mobile check deposit limit?",
    answer:
      "Mobile check deposits allow up to $5,000.00 per day. Submitted deposits appear as pending until funds clear.",
  },
  {
    id: "faq-transfer",
    question: "How fast are internal transfers between my accounts?",
    answer:
      "Internal transfers between your Solarity CU accounts post immediately and appear in both account transaction histories.",
  },
  {
    id: "faq-card",
    question: "How can I temporarily lock my debit card?",
    answer:
      "Open Settings & eStatements and choose the Card Controls tab to toggle Lock debit card on or off.",
  },
  {
    id: "faq-routing",
    question: "Where can I find Solarity CU routing and NMLS numbers?",
    answer:
      "You can view Solarity CU's routing number (325000000) inside Account Details on any deposit account.",
  },
] as const;

/**
 * Member Support, Contact, Branch Info & FAQs page.
 */
export function SupportPageView() {
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-deposit");

  return (
    <DashboardScenicShell mobileTitle="Support" activeMobileTab="menu">
      {/* Full-width orange header band + curved white page surface */}
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">Support</h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Reach Member Care, view branch details, or browse answers to
              common questions.
            </p>
          </div>
        </section>

        {/* Curved-top full-width white body */}
        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
        {/* Contact & locations grid */}
        <div
          id="contact"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2.5 text-[#c46326]">
              <PhoneCall
                className="h-5 w-5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h4 className="text-sm font-bold text-[#1c1c1e]">
                Member Care Phone
              </h4>
            </div>
            <p className="mt-2 text-lg font-bold text-[#1c1c1e]">
              800.463.5262
            </p>
            <p className="mt-1 text-xs font-normal text-[#4b5563]">
              Mon&ndash;Fri, 8:00 AM &ndash; 6:00 PM PT
            </p>
            <Link
              href="/dashboard/messages?tab=chat"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#c46326] underline underline-offset-4 hover:text-brand-orange"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Open Live Chat
            </Link>
          </div>

          <div
            id="locations"
            className="rounded-xl border border-slate-200 bg-slate-50 p-5"
          >
            <div className="flex items-center gap-2.5 text-[#c46326]">
              <MapPin
                className="h-5 w-5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h4 className="text-sm font-bold text-[#1c1c1e]">
                Mailing Address &amp; Branch
              </h4>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#1c1c1e]">
              Solarity Credit Union
            </p>
            <p className="mt-1 text-xs font-normal text-[#4b5563]">
              P.O. Box 4200, Solarity, WA 98901-4200
            </p>
            <p className="mt-2 text-xs font-normal text-[#6b7280]">
              Open Monday&ndash;Friday, 9:00 AM &ndash; 5:00 PM PT.
            </p>
          </div>
        </div>

        {/* FAQs accordion */}
        <section
          id="faqs"
          aria-labelledby="support-faqs-heading"
          className="mt-8 max-w-[820px]"
        >
          <h4
            id="support-faqs-heading"
            className="mb-3 text-base font-bold text-[#1c1c1e]"
          >
            Frequently Asked Questions
          </h4>
          <ul className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <li key={faq.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqId((prev) =>
                        prev === faq.id ? null : faq.id
                      )
                    }
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#1c1c1e]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#6b7280] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#c46326]" : ""
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p
                      id={`${faq.id}-panel`}
                      className="pb-4 text-sm font-normal text-[#4b5563]"
                    >
                      {faq.answer}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      </div>
      </div>
    </DashboardScenicShell>
  );
}
