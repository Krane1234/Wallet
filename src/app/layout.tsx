import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solarity CU | Digital Banking",
  description:
    "Original digital banking interface for Solarity CU built with Next.js, strict TypeScript, and Tailwind CSS.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-surface-canvas font-sans text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
