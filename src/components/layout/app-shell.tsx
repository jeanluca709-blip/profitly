"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { CreditCard, LayoutDashboard, Settings } from "lucide-react";
import { usePathname } from "next/navigation";

import { UISettingsFab } from "@/components/profitly/ui-settings-fab";
import { useProfitly } from "@/components/profitly/profitly-provider";
import { navigation } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navIcons = {
  "/dashboard": LayoutDashboard,
  "/transactions": CreditCard,
  "/settings": Settings,
};

export function AppShell({
  children,
  header,
}: {
  children: ReactNode;
  header: ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useProfitly();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,92,255,0.12),transparent_24%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.08),transparent_20%),radial-gradient(circle_at_70%_0%,rgba(34,197,94,0.08),transparent_24%)]" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-4 sm:px-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-[28px] border border-white/6 bg-[#111113]/95 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.38)]">
          <div className="mb-8 flex items-center gap-3 px-2 pt-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-[linear-gradient(135deg,rgba(122,92,255,0.18),rgba(59,130,246,0.12),rgba(34,197,94,0.12))] text-lg font-semibold text-white">
              P
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-zinc-200">PROFITLY</p>
              <p className="text-xs text-zinc-500">Daily P&amp;L clarity</p>
            </div>
          </div>
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = navIcons[item.href as keyof typeof navIcons];
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                    active
                      ? "bg-white text-black"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 rounded-[24px] border border-white/6 bg-white/[0.025] p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">Account</p>
            <p className="mt-3 text-sm text-zinc-200">{user?.email ?? "Supabase session"}</p>
            <p className="mt-2 text-sm text-zinc-500">Your entries stay scoped to this account.</p>
          </div>
        </aside>

        <main className="space-y-6 pb-10">
          <div className="rounded-[28px] border border-white/6 bg-[#111113]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.38)] sm:p-6">
            {header}
          </div>
          {children}
        </main>
      </div>
      <UISettingsFab />
    </div>
  );
}
