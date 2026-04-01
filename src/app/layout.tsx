import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ProfitlyProvider } from "@/components/profitly/profitly-provider";
import { ThemeProvider } from "@/components/layout/theme-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Profitly",
  description: "A calm, premium P&L tracker for individual operators.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <ProfitlyProvider>{children}</ProfitlyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
