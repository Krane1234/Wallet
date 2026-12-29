export type DashboardLocale = "en" | "es";

export interface DashboardCopy {
  nav: {
    accounts: string;
    transfers: string;
    openApply: string;
    selfService: string;
    messages: string;
    settings: string;
    support: string;
  };
  mobileNav: {
    accounts: string;
    transfer: string;
    chat: string;
    deposit: string;
    menu: string;
  };
  accountsTitle: string;
  accountSummaryTitle: string;
  ungroupedAccounts: string;
  balanceLabel: string;
  availableLabel: string;
  transferFrom: string;
  transferTo: string;
  transactionsTitle: string;
  historyTab: string;
  upcomingTab: string;
  searchPlaceholder: string;
  noSearchMatches: string;
  noUpcoming: string;
  menuTitle: string;
  signOff: string;
  letsChat: string;
  makeTransferTitle: string;
  toggleToEs: string;
  toggleToEn: string;
  darkModeLabel: string;
  lightModeLabel: string;
}

export const DASHBOARD_COPY: Record<DashboardLocale, DashboardCopy> = {
  en: {
    nav: {
      accounts: "Accounts",
      transfers: "Transfers & Payments",
      openApply: "Open & Apply",
      selfService: "Self-Service",
      messages: "Messages & Alerts",
      settings: "Settings",
      support: "Support",
    },
    mobileNav: {
      accounts: "Accounts",
      transfer: "Transfer",
      chat: "Chat",
      deposit: "Deposit",
      menu: "Menu",
    },
    accountsTitle: "Accounts",
    accountSummaryTitle: "Account summary",
    ungroupedAccounts: "Ungrouped Accounts",
    balanceLabel: "Balance",
    availableLabel: "Available",
    transferFrom: "Transfer from",
    transferTo: "Transfer to",
    transactionsTitle: "Transactions",
    historyTab: "History",
    upcomingTab: "Upcoming",
    searchPlaceholder:
      "Search for transaction by amount, description, note or date (mm/dd/yyyy)",
    noSearchMatches: "No transactions match your search.",
    noUpcoming: "No upcoming transactions scheduled.",
    menuTitle: "Menu",
    signOff: "Sign off",
    letsChat: "Let's Chat",
    makeTransferTitle: "Make a transfer",
    toggleToEs: "Switch language to Spanish",
    toggleToEn: "Cambiar idioma a inglés",
    darkModeLabel: "Switch to dark mode",
    lightModeLabel: "Switch to light mode",
  },
  es: {
    nav: {
      accounts: "Cuentas",
      transfers: "Transferencias y Pagos",
      openApply: "Abrir y Solicitar",
      selfService: "Autoservicio",
      messages: "Mensajes y Alertas",
      settings: "Configuración",
      support: "Soporte",
    },
    mobileNav: {
      accounts: "Cuentas",
      transfer: "Transferir",
      chat: "Chat",
      deposit: "Depositar",
      menu: "Menú",
    },
    accountsTitle: "Cuentas",
    accountSummaryTitle: "Resumen de cuenta",
    ungroupedAccounts: "Cuentas sin agrupar",
    balanceLabel: "Saldo",
    availableLabel: "Disponible",
    transferFrom: "Transferir desde",
    transferTo: "Transferir a",
    transactionsTitle: "Transacciones",
    historyTab: "Historial",
    upcomingTab: "Próximas",
    searchPlaceholder:
      "Buscar transacción por monto, descripción, nota o fecha (mm/dd/aaaa)",
    noSearchMatches: "Ninguna transacción coincide con tu búsqueda.",
    noUpcoming: "No hay transacciones próximas programadas.",
    menuTitle: "Menú",
    signOff: "Cerrar sesión",
    letsChat: "Chatear",
    makeTransferTitle: "Hacer una transferencia",
    toggleToEs: "Cambiar idioma a español",
    toggleToEn: "Switch language to English",
    darkModeLabel: "Cambiar a modo oscuro",
    lightModeLabel: "Cambiar a modo claro",
  },
};
