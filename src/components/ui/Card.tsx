import type { HTMLAttributes, ReactNode } from "react";

type CardElement = "div" | "section" | "article";
type CardPadding = "none" | "sm" | "md" | "lg";

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6 sm:p-8",
};

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement;
  padding?: CardPadding;
  interactive?: boolean;
  children: ReactNode;
}

/**
 * Surface container for grouping related banking content.
 */
export function Card({
  as = "div",
  padding = "md",
  interactive = false,
  className = "",
  children,
  ...props
}: CardProps) {
  const Component = as;
  const interactiveClass = interactive
    ? "transition-all hover:border-brand-blue/40 hover:shadow-md"
    : "";

  return (
    <Component
      className={`rounded-xl border border-border-default bg-surface-card shadow-xs ${PADDING_CLASSES[padding]} ${interactiveClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}

export interface CardHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({
  title,
  description,
  action,
  className = "",
}: CardHeaderProps) {
  return (
    <div
      className={`flex items-start justify-between gap-4 ${className}`.trim()}
    >
      <div className="min-w-0">
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-text-secondary">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardContent({
  className = "",
  children,
  ...props
}: CardContentProps) {
  return (
    <div className={`mt-4 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardFooter({
  className = "",
  children,
  ...props
}: CardFooterProps) {
  return (
    <div
      className={`mt-5 flex items-center justify-between gap-3 border-t border-border-default pt-4 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
