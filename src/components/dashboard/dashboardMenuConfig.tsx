import {
  ArrowLeftRight,
  ArrowUpDown,
  BadgeDollarSign,
  Ban,
  Bell,
  BookOpen,
  Calendar,
  CircleDollarSign,
  CircleHelp,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  FileText,
  History,
  Landmark,
  Mail,
  MapPin,
  PhoneCall,
  PiggyBank,
  Plane,
  Rows2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  UserCog,
  Wallet,
} from "lucide-react";
import type { DashboardMenuItem } from "./DashboardMegaMenu";

export interface DashboardMegaMenuConfig {
  title: string;
  items: readonly DashboardMenuItem[];
}

const iconProps = {
  className: "h-[18px] w-[18px]",
  strokeWidth: 1.75,
} as const;

/**
 * Shared mega-menu configuration for all 7 desktop dashboard navigation tabs.
 * Links use in-page hash anchors until each dedicated sub-route is added.
 */
export const DASHBOARD_MEGA_MENUS: Record<string, DashboardMegaMenuConfig> = {
  accounts: {
    title: "Accounts",
    items: [
      {
        label: "Accounts Overview",
        href: "/dashboard",
        icon: <Wallet {...iconProps} />,
      },
      {
        label: "Year End Information",
        href: "/dashboard/statements?tab=year-end",
        icon: <FileCheck2 {...iconProps} />,
      },
      {
        label: "View eStatements",
        href: "/dashboard/statements?tab=view",
        icon: <FileText {...iconProps} />,
      },
      {
        label: "Manage eStatements",
        href: "/dashboard/statements?tab=manage",
        icon: <Rows2 {...iconProps} />,
      },
    ],
  },
  transfers: {
    title: "Transfers & Payments",
    items: [
      {
        label: "Make a Transfer",
        href: "/dashboard/transfers",
        icon: <ArrowUpDown {...iconProps} />,
      },
      {
        label: "External Transfers",
        href: "/dashboard/transfers?tab=external",
        icon: <ArrowLeftRight {...iconProps} />,
      },
      {
        label: "Scheduled Transfers",
        href: "/dashboard/transfers?tab=scheduled",
        icon: <History {...iconProps} />,
      },
      {
        label: "Bill Pay",
        href: "/dashboard/transfers?tab=bill-pay",
        icon: <CircleDollarSign {...iconProps} />,
      },
      {
        label: "Pay Loan with Card or External Account",
        href: "/dashboard/transfers?tab=pay-loan",
        icon: <BadgeDollarSign {...iconProps} />,
      },
    ],
  },
  "open-apply": {
    title: "Open & Apply",
    items: [
      {
        label: "Open a Checking or Savings Account",
        href: "/dashboard/apply",
        icon: <PiggyBank {...iconProps} />,
      },
      {
        label: "Apply for a Loan",
        href: "/dashboard/apply?tab=loans",
        icon: <Landmark {...iconProps} />,
      },
      {
        label: "Apply for a Credit Card",
        href: "/dashboard/apply?tab=cards",
        icon: <CreditCard {...iconProps} />,
      },
      {
        label: "View Application Status",
        href: "/dashboard/apply?tab=status",
        icon: <ClipboardCheck {...iconProps} />,
      },
    ],
  },
  "self-service": {
    title: "Self-Service",
    items: [
      {
        label: "Card Management",
        href: "/dashboard/self-service?tab=cards",
        icon: <CreditCard {...iconProps} />,
      },
      {
        label: "Stop Check Payment",
        href: "/dashboard/self-service?tab=stop-check",
        icon: <Ban {...iconProps} />,
      },
      {
        label: "Order Checks",
        href: "/dashboard/self-service?tab=checks",
        icon: <BookOpen {...iconProps} />,
      },
      {
        label: "Travel Notifications",
        href: "/dashboard/self-service?tab=travel",
        icon: <Plane {...iconProps} />,
      },
    ],
  },
  messages: {
    title: "Messages & Alerts",
    items: [
      {
        label: "Message Center",
        href: "/dashboard/messages",
        icon: <Mail {...iconProps} />,
      },
      {
        label: "Manage Alerts",
        href: "/dashboard/messages?tab=alerts",
        icon: <Bell {...iconProps} />,
      },
      {
        label: "Alert History",
        href: "/dashboard/messages?tab=alerts",
        icon: <History {...iconProps} />,
      },
    ],
  },
  settings: {
    title: "Settings",
    items: [
      {
        label: "Profile & Contact Info",
        href: "/dashboard/settings",
        icon: <UserCog {...iconProps} />,
      },
      {
        label: "Security & Password",
        href: "/dashboard/settings?tab=security",
        icon: <ShieldCheck {...iconProps} />,
      },
      {
        label: "Account Nicknames & Order",
        href: "/dashboard/account-details?tab=edit",
        icon: <SlidersHorizontal {...iconProps} />,
      },
      {
        label: "Text Banking & Notifications",
        href: "/dashboard/messages?tab=alerts",
        icon: <Smartphone {...iconProps} />,
      },
    ],
  },
  support: {
    title: "Support",
    items: [
      {
        label: "Contact Solarity CU",
        href: "/dashboard/support#contact",
        icon: <PhoneCall {...iconProps} />,
      },
      {
        label: "Branch & ATM Locations",
        href: "/dashboard/support#locations",
        icon: <MapPin {...iconProps} />,
      },
      {
        label: "FAQs & Help Center",
        href: "/dashboard/support#faqs",
        icon: <CircleHelp {...iconProps} />,
      },
      {
        label: "Schedule an Appointment",
        href: "/dashboard/support#contact",
        icon: <Calendar {...iconProps} />,
      },
    ],
  },
};
