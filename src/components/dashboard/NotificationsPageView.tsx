"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck, Settings } from "lucide-react";
import { DashboardScenicShell } from "./DashboardScenicShell";

interface DemoNotification {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: "Statement" | "Security" | "Account" | "Deposit";
}

const DEMO_NOTIFICATIONS: readonly DemoNotification[] = [
  {
    id: "notif-1",
    title: "December eStatement is ready",
    summary:
      "Your December 2026 statement is available to review under Statements & Documents.",
    date: "Dec 27, 2026",
    category: "Statement",
  },
  {
    id: "notif-2",
    title: "Security reminder: protect one-time codes",
    summary:
      "Solarity CU will never ask for your password or verification code by phone or text.",
    date: "Dec 24, 2026",
    category: "Security",
  },
  {
    id: "notif-3",
    title: "Holiday branch hours",
    summary:
      "Online banking, mobile check deposit, and surcharge-free ATMs remain open 24/7.",
    date: "Dec 22, 2026",
    category: "Account",
  },
  {
    id: "notif-4",
    title: "Mobile check deposit limit",
    summary:
      "Your daily mobile check deposit limit is currently set to $5,000.00.",
    date: "Dec 18, 2026",
    category: "Deposit",
  },
];

/**
 * Full-page Notifications view linked to the top-bar Bell icon on mobile and desktop.
 */
export function NotificationsPageView() {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [readIds, setReadIds] = useState<readonly string[]>(["notif-3", "notif-4"]);

  const unreadCount = DEMO_NOTIFICATIONS.filter(
    (item) => !readIds.includes(item.id)
  ).length;

  const visibleItems =
    filter === "unread"
      ? DEMO_NOTIFICATIONS.filter((item) => !readIds.includes(item.id))
      : DEMO_NOTIFICATIONS;

  function markAsRead(id: string) {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function markAllRead() {
    setReadIds(DEMO_NOTIFICATIONS.map((item) => item.id));
  }

  return (
    <DashboardScenicShell mobileTitle="Notifications" activeMobileTab="accounts">
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-4 px-5 py-7 sm:px-8 lg:px-10">
            <div>
              <h2 className="text-2xl font-bold text-[#1c1c1e]">
                Notifications
              </h2>
              <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
                {unreadCount > 0
                  ? `You have ${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}.`
                  : "You're all caught up."}
              </p>
            </div>
            <Link
              href="/dashboard/messages?tab=alerts"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-[#b45a28] shadow-xs transition-colors hover:bg-white/90"
            >
              <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
              Alert preferences
            </Link>
          </div>
        </section>

        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="w-full border-b border-slate-200">
            <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-2 px-4 sm:px-8 lg:px-10">
              <div role="tablist" aria-label="Filter notifications" className="flex gap-x-1">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "unread", label: `Unread (${unreadCount})` },
                  ] as const
                ).map((tab) => {
                  const isActive = tab.id === filter;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(tab.id)}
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

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-xs font-semibold text-[#c46326] transition-colors hover:text-brand-orange"
                >
                  <CheckCheck className="h-4 w-4" aria-hidden="true" />
                  Mark all as read
                </button>
              )}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1080px] px-5 py-4 sm:px-8 lg:px-10">
            <div className="max-w-[820px]">
              {visibleItems.length === 0 ? (
                <div className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-5 py-10 text-center">
                  <Bell
                    className="mx-auto h-7 w-7 text-[#c46326]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold text-[#1c1c1e]">
                    No unread notifications
                  </p>
                  <p className="mt-1 text-xs font-normal text-[#4b5563]">
                    Switch to the All tab to review past notices.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-slate-200">
                  {visibleItems.map((item) => {
                    const isUnread = !readIds.includes(item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => markAsRead(item.id)}
                          className="flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left transition-colors hover:bg-slate-50/70"
                        >
                          <div className="flex min-w-0 items-start gap-3">
                            <span
                              className={`mt-1.5 inline-flex h-2.5 w-2.5 shrink-0 rounded-full ${
                                isUnread ? "bg-[#f47b34]" : "bg-transparent"
                              }`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p
                                  className={`text-sm ${
                                    isUnread
                                      ? "font-bold text-[#1c1c1e]"
                                      : "font-medium text-[#374151]"
                                  }`}
                                >
                                  {item.title}
                                </p>
                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#4b5563]">
                                  {item.category}
                                </span>
                              </div>
                              <p className="mt-1 text-xs font-normal text-[#4b5563]">
                                {item.summary}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 text-xs font-normal text-[#6b7280]">
                            {item.date}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardScenicShell>
  );
}
