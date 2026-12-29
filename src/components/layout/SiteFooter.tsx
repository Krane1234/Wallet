import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface FooterLink {
  label: string;
  href: string;
}

const SERVICES_LINKS: readonly FooterLink[] = [
  { label: "Auto, RV, Boat and Motor Sport Loans", href: "#auto-rv-loans" },
  { label: "Business Banking", href: "#business-banking" },
  { label: "Commercial Real Estate", href: "#business-banking" },
  { label: "Credit Cards", href: "#visa-credit-cards" },
  { label: "Home Loans", href: "#home-loans" },
  { label: "Online and Mobile Banking", href: "#membership-perks" },
  { label: "Personal Banking", href: "#personal-banking" },
];

const SUPPORT_LINKS: readonly FooterLink[] = [
  { label: "Accessibility Statement", href: "#accessibility" },
  { label: "Avoid Foreclosure", href: "#home-loans" },
  { label: "Disclosures", href: "#disclosures" },
  { label: "FAQs", href: "#faqs" },
  { label: "Fee Schedules", href: "#fees" },
  { label: "Fraud Alerts and Education", href: "#helpful-articles" },
  { label: "Helpful Articles", href: "#helpful-articles" },
  { label: "Loan Payment Assistance", href: "#make-loan-payment" },
  { label: "Privacy", href: "#privacy" },
];

const CONNECT_LINKS: readonly FooterLink[] = [
  { label: "Careers", href: "#careers" },
  { label: "Contact Us", href: "#contact" },
  { label: "Make a Loan Payment", href: "#make-loan-payment" },
  { label: "Central Branch", href: "#locations" },
  { label: "Northside Branch", href: "#locations" },
  { label: "Westside Branch", href: "#locations" },
  { label: "Valley Branch", href: "#locations" },
  { label: "Eastgate Branch", href: "#locations" },
  { label: "Riverfront Branch", href: "#locations" },
];

const ALSO_OF_INTEREST_LINKS: readonly FooterLink[] = [
  { label: "Local Financial Guide", href: "#helpful-articles" },
  {
    label: "Washington State First Time Home Buyer Loans",
    href: "#home-loans",
  },
  { label: "A smarter way to save", href: "#featured-deals" },
];

interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "facebook",
    label: "Solarity Credit Union on Facebook",
    href: "#social-facebook",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.4V21h3.1Z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Solarity Credit Union on Instagram",
    href: "#social-instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "tiktok",
    label: "Solarity Credit Union on TikTok",
    href: "#social-tiktok",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M16.6 5.8A4.2 4.2 0 0 1 15.5 3h-3v12.4a2.4 2.4 0 1 1-1.7-2.3V10a5.4 5.4 0 1 0 4.7 5.4V9a7.2 7.2 0 0 0 4.2 1.4V7.4a4.2 4.2 0 0 1-3.1-1.6Z" />
      </svg>
    ),
  },
  {
    id: "youtube",
    label: "Solarity Credit Union on YouTube",
    href: "#social-youtube",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "Solarity Credit Union on LinkedIn",
    href: "#social-linkedin",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M6.9 8.5H3.6V20h3.3V8.5ZM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.4c0-3.4-1.8-5-4.3-5-2 0-2.9 1.1-3.4 1.9V8.5H9.4V20h3.3v-6c0-1.6.3-3.1 2.2-3.1 1.9 0 1.9 1.8 1.9 3.2V20h3.3l.3-6.6Z" />
      </svg>
    ),
  },
];

/**
 * Site-wide footer for Solarity Credit Union featuring contact details,
 * organized navigation columns, "Also of Interest" bar, and bottom legal row.
 */
export function SiteFooter() {
  return (
    <footer className="w-full bg-surface-card text-[#22252A]">
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        {/* Brand Logo */}
        <div className="pt-12 pb-8">
          <Link
            href="/"
            aria-label="Solarity Credit Union home"
            className="inline-flex rounded-md focus-visible:outline-offset-4"
          >
            <BrandLogo size="md" />
          </Link>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Contact Details */}
          <div className="space-y-6 text-sm leading-relaxed">
            <p className="text-[#22252A]">
              Call us:{" "}
              <a
                href="tel:8004635262"
                className="font-bold text-[#22252A] hover:text-brand-blue hover:underline"
              >
                800.463.5262
              </a>
            </p>

            <div>
              <h3 className="font-bold text-[#22252A]">
                Member Contact Center Hours
              </h3>
              <p className="mt-1.5 text-[#374151]">
                Monday through Friday: 8 a.m. to 5:30 p.m. PT
              </p>
              <p className="mt-1 italic text-[#374151]">
                Branch hours may differ.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#22252A]">Mailing Address</h3>
              <address className="mt-1.5 not-italic text-[#374151]">
                P.O. Box 4200
                <br />
                Solarity, WA 98901-4200
              </address>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-sm font-bold text-[#22252A]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-brand-blue underline-offset-4 transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Help & Support */}
          <div>
            <h3 className="text-sm font-bold text-[#22252A]">Help &amp; Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-brand-blue underline-offset-4 transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div>
            <h3 className="text-sm font-bold text-[#22252A]">Connect With Us</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONNECT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-brand-blue underline-offset-4 transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Also of Interest Strip */}
        <div className="border-t border-border-default py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="font-bold text-[#22252A]">Also of Interest</span>
            {ALSO_OF_INTEREST_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-brand-blue underline-offset-4 transition-colors hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Full-width orange divider rule */}
      <div className="w-full border-t border-brand-orange/70" />

      {/* Bottom Legal & Social Row */}
      <div className="w-full px-4 py-8 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-2 text-xs leading-relaxed text-[#374151]">
            <p>
              &copy; 2026 Solarity Credit Union. All rights reserved. All loans
              subject to credit approval. Membership required and open to
              eligible Washington State residents.
            </p>
            <p>
              Equal Housing Opportunity | NMLS #000000 | Routing #000000000
            </p>
          </div>

          <div className="flex items-center gap-4 lg:pt-0.5">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.id}
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#22252A] transition-colors hover:text-brand-orange"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
