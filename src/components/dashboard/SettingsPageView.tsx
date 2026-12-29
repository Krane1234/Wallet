"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  FileText,
  Globe,
  Moon,
  ShieldCheck,
} from "lucide-react";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { useDashboardData } from "./DashboardDataContext";
import { StatementPreviewModal } from "./StatementPreviewModal";

type SettingsTabId =
  | "profile"
  | "security"
  | "estatements"
  | "cards"
  | "preferences";

const STATEMENTS = [
  { id: "stmt-2026-12", title: "December 2026 Statement", date: "Dec 27, 2026" },
  { id: "stmt-2026-11", title: "November 2026 Statement", date: "Nov 28, 2026" },
  { id: "stmt-2026-10", title: "October 2026 Statement", date: "Oct 29, 2026" },
] as const;

function resolveTab(raw: string | null): SettingsTabId {
  if (
    raw === "security" ||
    raw === "estatements" ||
    raw === "cards" ||
    raw === "preferences"
  ) {
    return raw;
  }
  return "profile";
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
 * Full-page Settings, Security (with password update form), eStatements,
 * Card Controls, and Preferences view with curved orange-to-white seam.
 */
export function SettingsPageView() {
  const {
    member,
    updateMemberProfile,
    locale,
    setLocale,
    theme,
    setTheme,
  } = useDashboardData();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<SettingsTabId>(
    resolveTab(searchParams.get("tab"))
  );
  const [fullName, setFullName] = useState(member.fullName);
  const [email, setEmail] = useState(member.email);
  const [phone, setPhone] = useState("800.463.5262");
  const [address, setAddress] = useState(
    "P.O. Box 4200, Solarity, WA 98901-4200"
  );
  const [profileSaved, setProfileSaved] = useState(false);

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  const [paperlessEnabled, setPaperlessEnabled] = useState(true);
  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    date: string;
  } | null>(null);
  const [cardLocked, setCardLocked] = useState(false);
  const [internationalEnabled, setInternationalEnabled] = useState(false);

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const addressId = useId();
  const currentPwId = useId();
  const newPwId = useId();
  const confirmPwId = useId();

  function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateMemberProfile({ fullName, email });
    setProfileSaved(true);
  }

  function handleUpdatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (currentPassword.length === 0) {
      setPasswordStatus({
        type: "error",
        text: "Please enter your current password.",
      });
      return;
    }
    if (newPassword.length < 8) {
      setPasswordStatus({
        type: "error",
        text: "New password must be at least 8 characters.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({
        type: "error",
        text: "New passwords do not match.",
      });
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordStatus({
      type: "ok",
      text: "Your password has been updated successfully.",
    });
  }

  return (
    <DashboardScenicShell mobileTitle="Settings" activeMobileTab="menu">
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Settings &amp; eStatements
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Update contact details, security preferences, eStatements, and
              debit card controls.
            </p>
          </div>
        </section>

        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="w-full border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Settings sections"
              className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
            >
              {(
                [
                  { id: "profile", label: "Profile" },
                  { id: "security", label: "Security" },
                  { id: "estatements", label: "eStatements" },
                  { id: "cards", label: "Card Controls" },
                  { id: "preferences", label: "Preferences" },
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

          <div className="mx-auto w-full max-w-[1080px] px-5 pb-10 sm:px-8 lg:px-10">
            <div className="max-w-[820px]">
              {activeTab === "profile" && (
                <form onSubmit={handleSaveProfile} className="space-y-4 py-6">
                  {profileSaved && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-normal text-emerald-800"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Your profile details have been updated.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={nameId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Full name
                      </label>
                      <input
                        id={nameId}
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setProfileSaved(false);
                        }}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={emailId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Email address
                      </label>
                      <input
                        id={emailId}
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setProfileSaved(false);
                        }}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={phoneId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Phone number
                      </label>
                      <input
                        id={phoneId}
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setProfileSaved(false);
                        }}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={addressId}
                        className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                      >
                        Mailing address
                      </label>
                      <input
                        id={addressId}
                        type="text"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          setProfileSaved(false);
                        }}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-slate-200 pt-5">
                    <button
                      type="submit"
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                    >
                      Save changes
                    </button>
                  </div>
                </form>
              )}

              {activeTab === "security" && (
                <div className="divide-y divide-slate-200 py-4">
                  <ToggleRow
                    label="Two-factor verification"
                    description="Require a one-time code when signing in from a new browser."
                    checked={twoFactorEnabled}
                    onToggle={() => setTwoFactorEnabled((prev) => !prev)}
                  />

                  <form
                    onSubmit={handleUpdatePassword}
                    className="space-y-4 py-6"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#1c1c1e]">
                      <ShieldCheck
                        className="h-5 w-5 shrink-0 text-[#c46326]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Change password</span>
                    </div>

                    {passwordStatus && (
                      <div
                        role={
                          passwordStatus.type === "error" ? "alert" : "status"
                        }
                        aria-live="polite"
                        className={`rounded-lg border px-4 py-3 text-sm font-normal ${
                          passwordStatus.type === "error"
                            ? "border-red-200 bg-red-50 text-red-800"
                            : "border-emerald-200 bg-emerald-50 text-emerald-800"
                        }`}
                      >
                        {passwordStatus.text}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor={currentPwId}
                          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                        >
                          Current password
                        </label>
                        <input
                          id={currentPwId}
                          type="password"
                          value={currentPassword}
                          onChange={(e) => {
                            setCurrentPassword(e.target.value);
                            setPasswordStatus(null);
                          }}
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={newPwId}
                          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                        >
                          New password
                        </label>
                        <input
                          id={newPwId}
                          type="password"
                          value={newPassword}
                          onChange={(e) => {
                            setNewPassword(e.target.value);
                            setPasswordStatus(null);
                          }}
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={confirmPwId}
                          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                        >
                          Confirm password
                        </label>
                        <input
                          id={confirmPwId}
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            setPasswordStatus(null);
                          }}
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                      >
                        Update password
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === "estatements" && (
                <div className="py-4">
                  <div className="border-b border-slate-200">
                    <ToggleRow
                      label="Paperless eStatements"
                      description="Receive monthly statements digitally instead of by mail."
                      checked={paperlessEnabled}
                      onToggle={() => setPaperlessEnabled((prev) => !prev)}
                    />
                  </div>

                  <ul className="divide-y divide-slate-200 py-2">
                    {STATEMENTS.map((stmt) => (
                      <li
                        key={stmt.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <FileText
                            className="h-5 w-5 shrink-0 text-[#c46326]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#1c1c1e]">
                              {stmt.title}
                            </p>
                            <p className="text-xs font-normal text-[#6b7280]">
                              Issued {stmt.date}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewDoc({
                              title: stmt.title,
                              date: stmt.date,
                            })
                          }
                          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                        >
                          View PDF
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "cards" && (
                <div className="py-5">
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

              {activeTab === "preferences" && (
                <div className="divide-y divide-slate-200 py-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div className="flex items-start gap-3">
                      <Globe
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#c46326]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1c1c1e]">
                          Language
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-[#4b5563]">
                          Choose your preferred display language.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLocale("en")}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          locale === "en"
                            ? "bg-[#f47b34] text-white"
                            : "border border-slate-300 bg-white text-[#1c1c1e] hover:bg-slate-50"
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setLocale("es")}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          locale === "es"
                            ? "bg-[#f47b34] text-white"
                            : "border border-slate-300 bg-white text-[#1c1c1e] hover:bg-slate-50"
                        }`}
                      >
                        Español
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div className="flex items-start gap-3">
                      <Moon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#c46326]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1c1c1e]">
                          Appearance
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-[#4b5563]">
                          Select your preferred portal theme.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTheme("light")}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          theme === "light"
                            ? "bg-[#f47b34] text-white"
                            : "border border-slate-300 bg-white text-[#1c1c1e] hover:bg-slate-50"
                        }`}
                      >
                        Light
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme("dark")}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          theme === "dark"
                            ? "bg-[#f47b34] text-white"
                            : "border border-slate-300 bg-white text-[#1c1c1e] hover:bg-slate-50"
                        }`}
                      >
                        Dark
                      </button>
                    </div>
                  </div>
                </div>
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
