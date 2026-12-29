import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
  hideLabel?: boolean;
  wrapperClassName?: string;
}

/**
 * Accessible labeled input field supporting helper hints, inline validation errors,
 * and optional leading/trailing adornments (such as currency symbols or icons).
 */
export function Input({
  label,
  hint,
  error,
  leftAdornment,
  rightAdornment,
  hideLabel = false,
  id,
  className = "",
  wrapperClassName = "",
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const borderClass = error
    ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200"
    : "border-border-default";

  const paddingLeftClass = leftAdornment ? "pl-9" : "pl-3.5";
  const paddingRightClass = rightAdornment ? "pr-9" : "pr-3.5";

  return (
    <div className={`w-full ${wrapperClassName}`.trim()}>
      <label
        htmlFor={inputId}
        className={
          hideLabel
            ? "sr-only"
            : "mb-1.5 block text-sm font-medium text-text-primary"
        }
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {leftAdornment && (
          <span
            className="pointer-events-none absolute left-3 inline-flex items-center text-sm text-text-secondary"
            aria-hidden="true"
          >
            {leftAdornment}
          </span>
        )}

        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`h-10 w-full rounded-lg border bg-surface-card text-sm text-text-primary placeholder:text-slate-400 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 ${borderClass} ${paddingLeftClass} ${paddingRightClass} ${className}`.trim()}
          {...props}
        />

        {rightAdornment && (
          <span
            className="absolute right-3 inline-flex items-center text-sm text-text-secondary"
            aria-hidden="true"
          >
            {rightAdornment}
          </span>
        )}
      </div>

      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-text-secondary">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
