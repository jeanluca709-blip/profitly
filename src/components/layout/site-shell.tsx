import type { ReactNode } from "react";
import Link from "next/link";

import { appName } from "@/lib/constants";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080c14] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(30,196,140,0.18),transparent_32%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_24%),linear-gradient(180deg,#0b1019_0%,#080c14_45%,#070a11_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-lg font-semibold text-emerald-100">
              P
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.2em] text-slate-300">{appName}</div>
              <div className="text-xs text-slate-500">Personal profit clarity</div>
            </div>
          </Link>
          {children}
        </header>
      </div>
    </div>
  );
}
