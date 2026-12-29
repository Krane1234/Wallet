"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Lock,
  ChevronDown,
  ChevronRight,
  Languages,
  X,
} from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * LoginModal – sign-in panel rendered as a portal modal.
 * Centred on the viewport with a blurred backdrop over the home page.
 */
export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Only render portal after client mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Focus panel when it opens; restore focus on close
  useEffect(() => {
    if (isOpen) {
      panelRef.current?.focus();
    }
  }, [isOpen]);

  // Escape key closes
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!username.trim()) {
      setError("Please enter your username.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setError(data?.error ?? "Invalid username or password.");
        return;
      }

      setPassword("");
      onClose();
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach the sign-in service. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (!mounted || !isOpen) return null;

  return createPortal(
    // Backdrop
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sign in"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    >
      {/* Blurred dim overlay – click outside to close */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className="relative z-10 w-[411px] max-w-[calc(100vw-2rem)] mx-4 my-[15px] h-[700px] overflow-y-auto rounded-lg bg-[#2c2c2e] px-8 pb-10 pt-10 shadow-2xl focus:outline-none"
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in"
          className="absolute top-4 right-4 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Sign in to your account"
        >
          {/* ── Username ── */}
          <div className="mb-6">
            <div className="flex items-center gap-3 pb-2">
              <User
                className="h-5 w-5 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <label
                htmlFor="login-username"
                className="text-base font-normal text-slate-300"
              >
                Username:
              </label>
            </div>
            <div className="border-b border-slate-500 transition-colors focus-within:border-brand-orange">
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent py-1.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                aria-required="true"
              />
            </div>
          </div>

          {/* ── Password ── */}
          <div className="mb-8">
            <div className="flex items-center gap-3 pb-2">
              <Lock
                className="h-5 w-5 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <label
                htmlFor="login-password"
                className="text-base font-normal text-slate-300"
              >
                Password
              </label>
            </div>
            <div className="border-b border-slate-500 transition-colors focus-within:border-brand-orange">
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-1.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                aria-required="true"
              />
            </div>
          </div>

          {/* ── Inline error ── */}
          {error && (
            <p role="alert" className="mb-4 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* ── Sign in button ── */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-xl bg-brand-orange py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-orange-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {/* ── Helper links ── */}
        <div className="mt-7 space-y-3">
          <Link
            href="#forgot"
            onClick={onClose}
            className="flex items-center gap-1.5 text-sm text-brand-orange underline underline-offset-2 transition-opacity hover:opacity-80"
          >
            <span>Forgot username/password?</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="#enroll"
            onClick={onClose}
            className="flex items-center gap-1.5 text-sm text-brand-orange underline underline-offset-2 transition-opacity hover:opacity-80"
          >
            <span>Don&apos;t have an account? Enroll</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* ── Language selector ── */}
        <div className="mt-8">
          <button
            type="button"
            aria-label="Select language: English"
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <Languages className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>English</span>
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* ── reCAPTCHA notice ── */}
        <p className="mt-8 text-xs font-normal leading-relaxed text-slate-400">
          This site is protected by reCAPTCHA and the Google{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange underline underline-offset-2 hover:opacity-80"
          >
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange underline underline-offset-2 hover:opacity-80"
          >
            Terms of Service
          </a>{" "}
          apply.
        </p>
      </div>
    </div>,
    document.body
  );
}
