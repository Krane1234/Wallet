"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Bell, Mail, Send } from "lucide-react";
import { formatUsd } from "@/lib/money";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { useDashboardData } from "./DashboardDataContext";

type MessagesTabId = "inbox" | "alerts" | "chat";

interface DemoMessage {
  id: string;
  subject: string;
  sender: string;
  date: string;
  body: string;
}

interface AlertSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface ChatEntry {
  id: string;
  sender: "member" | "support";
  text: string;
  time: string;
}

const INITIAL_MESSAGES: readonly DemoMessage[] = [
  {
    id: "msg-1",
    subject: "December eStatement ready to view",
    sender: "Solarity CU Statements",
    date: "Dec 27, 2026",
    body: "Your December 2026 account statement is now available in digital banking. Review your monthly balance summary and transaction activity anytime.",
  },
  {
    id: "msg-2",
    subject: "Holiday branch hours notice",
    sender: "Member Services",
    date: "Dec 22, 2026",
    body: "Solarity CU branches will operate on reduced hours this week. Digital banking, mobile check deposit, and surcharge-free ATMs remain available 24/7.",
  },
  {
    id: "msg-3",
    subject: "Security reminder: never share one-time codes",
    sender: "Solarity CU Security",
    date: "Dec 15, 2026",
    body: "Solarity Credit Union will never call, text, or email asking for your password or verification code. Contact 800.463.5262 if you notice suspicious activity.",
  },
];

const INITIAL_ALERTS: readonly AlertSetting[] = [
  {
    id: "low-balance",
    label: "Low balance alert",
    description: "Notify me when any account drops below $250.00.",
    enabled: true,
  },
  {
    id: "large-debit",
    label: "Large withdrawal or transfer",
    description: "Notify me for debits or transfers over $500.00.",
    enabled: true,
  },
  {
    id: "deposit-posted",
    label: "Direct deposit & check clearing",
    description: "Notify me when deposits are received or cleared.",
    enabled: false,
  },
  {
    id: "security-login",
    label: "New device sign-in alert",
    description: "Notify me when my account is accessed from a new browser.",
    enabled: true,
  },
];

const INITIAL_CHAT: readonly ChatEntry[] = [
  {
    id: "chat-1",
    sender: "support",
    text: "Hi! Welcome to Solarity CU Member Care. How can I help with your accounts, transfers, deposits, or cards today?",
    time: "Just now",
  },
];

function buildSupportReply(message: string, balanceSummary: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("balance") || lower.includes("how much")) {
    return `Here is your current balance summary: ${balanceSummary}.`;
  }
  if (lower.includes("transfer") || lower.includes("send")) {
    return "You can move funds immediately under Transfers & Payments, including internal, external ACH, Bill Pay, and loan payments.";
  }
  if (lower.includes("deposit") || lower.includes("check")) {
    return "Mobile Check Deposit supports up to $5,000.00 per day. Open Deposit from the bottom menu to submit a check.";
  }
  if (lower.includes("card") || lower.includes("lock")) {
    return "You can lock or unlock your Solarity Debit Card (••••7392) anytime under Self-Service → Card Management.";
  }
  if (lower.includes("statement") || lower.includes("tax")) {
    return "Monthly eStatements and Form 1099-INT summaries are ready inside Accounts → View eStatements.";
  }
  if (lower.includes("loan") || lower.includes("auto")) {
    return "You can make a payment toward Auto Loan ••••2048 under Transfers & Payments → Pay Loan.";
  }
  if (lower.includes("hour") || lower.includes("phone") || lower.includes("call")) {
    return "Member Care is available Monday through Friday, 8:00 AM – 6:00 PM PT at 800.463.5262.";
  }
  return "Thanks for reaching out! I can help with balances, transfers, deposits, cards, statements, or loans — or call 800.463.5262 to speak directly with a specialist.";
}

function resolveTab(raw: string | null): MessagesTabId {
  if (raw === "alerts" || raw === "chat") return raw;
  return "inbox";
}

/**
 * Messages, Alerts & Live Chat view matching the dashboard's orange-header
 * and rounded-top white card layout. Tabs wrap cleanly on mobile.
 */
export function MessagesPageView() {
  const { accounts } = useDashboardData();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<MessagesTabId>(
    resolveTab(searchParams.get("tab"))
  );
  const [readIds, setReadIds] = useState<readonly string[]>(["msg-3"]);
  const [expandedMsgId, setExpandedMsgId] = useState<string | null>("msg-1");
  const [alerts, setAlerts] = useState<readonly AlertSetting[]>(INITIAL_ALERTS);
  const [chatHistory, setChatHistory] =
    useState<readonly ChatEntry[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatInputId = useId();

  function handleToggleMessage(id: string) {
    setExpandedMsgId((prev) => (prev === id ? null : id));
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function handleToggleAlert(id: string) {
    setAlerts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  }

  function handleSendChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const now = Date.now();
    const memberMsg: ChatEntry = {
      id: `chat-u-${now}`,
      sender: "member",
      text: trimmed,
      time: "Now",
    };
    const balanceSummary = accounts
      .map((a) => `${a.name} ${formatUsd(a.balanceCents)}`)
      .join(", ");
    const replyText = buildSupportReply(trimmed, balanceSummary);

    setChatHistory((prev) => [...prev, memberMsg]);
    setChatInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const replyMsg: ChatEntry = {
        id: `chat-s-${Date.now()}`,
        sender: "support",
        text: replyText,
        time: "Now",
      };
      setChatHistory((prev) => [...prev, replyMsg]);
      setIsTyping(false);
    }, 600);
  }

  return (
    <DashboardScenicShell
      mobileTitle="Messages & Chat"
      activeMobileTab="chat"
    >
      {/* Full-width orange header band + curved white page surface */}
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Messages &amp; Alerts
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Review secure notices, manage alert preferences, or chat with
              support.
            </p>
          </div>
        </section>

        {/* Curved-top full-width white body */}
        <div className="flex-1 rounded-t-2xl bg-white">
          {/* Tab strip */}
          <div className="w-full border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Messages and alerts sections"
          className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
        >
          {(
            [
              { id: "inbox", label: "Message Center" },
              { id: "alerts", label: "Alerts" },
              { id: "chat", label: "Live Chat" },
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

      {/* Full-page content body */}
      <div className="mx-auto w-full max-w-[1080px] bg-white px-5 pb-10 sm:px-8 lg:px-10">
        <div className="max-w-[820px]">
          {activeTab === "inbox" && (
            <ul className="divide-y divide-slate-200 py-2">
              {INITIAL_MESSAGES.map((msg) => {
                const isUnread = !readIds.includes(msg.id);
                const isExpanded = expandedMsgId === msg.id;
                return (
                  <li key={msg.id}>
                    <button
                      type="button"
                      onClick={() => handleToggleMessage(msg.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full cursor-pointer items-start justify-between gap-3 py-4 text-left"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={`mt-1.5 inline-flex h-2.5 w-2.5 shrink-0 rounded-full ${
                            isUnread ? "bg-[#f47b34]" : "bg-transparent"
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p
                            className={`text-sm ${
                              isUnread
                                ? "font-bold text-[#1c1c1e]"
                                : "font-medium text-[#374151]"
                            }`}
                          >
                            {msg.subject}
                          </p>
                          <p className="mt-0.5 text-xs font-normal text-[#6b7280]">
                            {msg.sender}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-normal text-[#6b7280]">
                        {msg.date}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="pb-4 pl-5 text-sm font-normal text-[#374151]">
                        <p className="rounded-lg bg-slate-50 px-4 py-3">
                          {msg.body}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {activeTab === "alerts" && (
            <div className="py-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-normal text-[#4b5563]">
                <Bell className="h-4 w-4 text-[#c46326]" aria-hidden="true" />
                <span>
                  Manage how and when Solarity CU sends account notices.
                </span>
              </div>

              <ul className="divide-y divide-slate-200">
                {alerts.map((alert) => (
                  <li
                    key={alert.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1c1c1e]">
                        {alert.label}
                      </p>
                      <p className="mt-0.5 text-xs font-normal text-[#4b5563]">
                        {alert.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={alert.enabled}
                      aria-label={alert.label}
                      onClick={() => handleToggleAlert(alert.id)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                        alert.enabled ? "bg-[#f47b34]" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                          alert.enabled ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "chat" && (
            <div className="flex flex-col py-6">
              <div
                aria-live="polite"
                className="mb-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                {chatHistory.map((entry) => (
                  <div
                    key={entry.id}
                    className={`flex ${
                      entry.sender === "member"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm font-normal ${
                        entry.sender === "member"
                          ? "bg-[#f47b34] text-white"
                          : "border border-slate-200 bg-white text-[#1c1c1e]"
                      }`}
                    >
                      <p>{entry.text}</p>
                      <p
                        className={`mt-1 text-[11px] ${
                          entry.sender === "member"
                            ? "text-white/80"
                            : "text-[#6b7280]"
                        }`}
                      >
                        {entry.time}
                      </p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-normal text-[#6b7280]">
                      Member Care is typing&hellip;
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSendChat}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor={chatInputId} className="sr-only">
                  Type a message for Solarity CU support
                </label>
                <div className="relative flex-1">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6b7280]"
                    aria-hidden="true"
                  />
                  <input
                    id={chatInputId}
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Write a message..."
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm font-normal text-[#1c1c1e] placeholder:text-slate-400 focus:border-[#d97736] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
      </div>
      </div>
    </DashboardScenicShell>
  );
}
