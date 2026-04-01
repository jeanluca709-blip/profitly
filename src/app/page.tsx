import Link from "next/link";
import { ArrowRight, CalendarRange, Layers3, WalletCards, Waves } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getOptionalServerUser, getServerProfile } from "@/lib/auth";
import { isOnboardingComplete } from "@/lib/profitly";

const highlights = [
  {
    title: "A 30-day view you actually want to open",
    description: "Daily P&L becomes one calm visual rhythm instead of a noisy spreadsheet ritual.",
    icon: CalendarRange,
  },
  {
    title: "Minimal manual entry",
    description: "Fast updates, lightweight editing, and zero gimmicks keep the habit frictionless.",
    icon: WalletCards,
  },
  {
    title: "Premium by restraint",
    description: "Dark surfaces, quiet spacing, and subtle motion make the product feel serious and expensive.",
    icon: Waves,
  },
];

const featureLines = [
  "Track daily income and expenses manually",
  "See profit and loss by day, week, month, and total",
  "Keep data tied to your account without adding clutter",
];

export default async function LandingPage() {
  const user = await getOptionalServerUser();
  const profile = user ? await getServerProfile(user.id) : null;
  const primaryHref = user ? (isOnboardingComplete(profile) ? "/dashboard" : "/onboarding") : "/create-account";
  const primaryLabel = user ? "Open app" : "Create account";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,92,255,0.12),transparent_24%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.08),transparent_18%),radial-gradient(circle_at_80%_0%,rgba(34,197,94,0.08),transparent_22%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-[linear-gradient(135deg,rgba(122,92,255,0.18),rgba(59,130,246,0.12),rgba(34,197,94,0.12))] text-lg font-semibold text-white">
              P
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.2em] text-zinc-300">PROFITLY</div>
              <div className="text-xs text-zinc-500">Premium personal P&amp;L</div>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            {!user ? (
              <Button asChild variant="ghost">
                <Link href="/sign-in">Sign in</Link>
              </Button>
            ) : null}
            <Button asChild variant="secondary">
              <Link href={primaryHref}>{user ? "Open app" : "Create account"}</Link>
            </Button>
          </div>
        </header>

        <main className="pb-20 pt-12 md:pt-20">
          <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <div className="inline-flex rounded-full border border-white/8 bg-[linear-gradient(90deg,rgba(122,92,255,0.16),rgba(59,130,246,0.12),rgba(34,197,94,0.1))] px-4 py-2 text-xs uppercase tracking-[0.3em] text-zinc-300">
                Profitly for individuals
              </div>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
                  The cleanest way to track personal profit and loss without turning it into a project.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-zinc-400 md:text-xl">
                  Profitly gives you a premium, focused place to log daily P&amp;L, review the current month, and keep a practical running ledger. The landing page can carry the atmosphere; the product stays functional.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {featureLines.map((line) => (
                  <div key={line} className="rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm text-zinc-300">
                    {line}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href={primaryHref}>
                    {primaryLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href={user ? "/transactions" : "/sign-in"}>{user ? "Open ledger" : "Sign in"}</Link>
                </Button>
              </div>
            </div>

            <Card className="relative overflow-hidden border-white/6 bg-[#111113]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(122,92,255,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.08),transparent_28%)]" />
              <CardContent className="relative p-6 sm:p-8">
                <div className="rounded-[28px] border border-white/8 bg-[#0d0d10] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-500">This month</p>
                      <p className="mt-2 text-4xl font-semibold text-white">$6,420</p>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300">
                      Monthly tracker
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.025] p-4">
                      <p className="text-sm text-zinc-500">Today</p>
                      <p className="mt-2 text-xl font-medium text-[#b8efc8]">$460</p>
                    </div>
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.025] p-4">
                      <p className="text-sm text-zinc-500">This week</p>
                      <p className="mt-2 text-xl font-medium text-white">$1,190</p>
                    </div>
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.025] p-4">
                      <p className="text-sm text-zinc-500">Total net</p>
                      <p className="mt-2 text-xl font-medium text-white">$18,640</p>
                    </div>
                  </div>
                  <div className="mt-8 rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-5">
                    <div className="flex items-center justify-between text-sm text-zinc-500">
                      <span>Current month preview</span>
                      <span>Functional by default</span>
                    </div>
                    <div className="mt-5 mb-3 grid grid-cols-7 gap-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => (
                        <div key={label} className="px-1 text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                          {label}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {["", "", "", "120", "-40", "0", "220", "540", "0", "180", "-65", "90", "0", "0", "760", "-140", "420", "0", "110", "0", "380", "0", "240", "0", "560", "-90", "150", "410", "0", "275", "0", "460"].map((raw, index) => {
                        if (!raw) {
                          return <div key={`blank-${index}`} className="min-h-[92px] rounded-[18px] border border-transparent" />;
                        }

                        const value = Number(raw);
                        return (
                          <div
                            key={`${value}-${index}`}
                            className={`rounded-[18px] border p-3 ${value > 0 ? "border-[#1f3a28] bg-[linear-gradient(180deg,rgba(34,197,94,0.12),rgba(17,17,19,0.9))]" : value < 0 ? "border-[#402323] bg-[linear-gradient(180deg,rgba(239,68,68,0.1),rgba(17,17,19,0.9))]" : "border-white/8 bg-white/[0.02]"}`}
                          >
                            <p className="text-sm font-medium text-white">{index + 1}</p>
                            <p className={`mt-5 text-xs font-medium ${value > 0 ? "text-[#b8efc8]" : value < 0 ? "text-[#ffc5bc]" : "text-zinc-500"}`}>
                              {value === 0 ? "Empty" : `${value > 0 ? "+" : "-"}$${Math.abs(value)}`}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="mt-12 grid gap-5 md:grid-cols-4">
            <Card className="border-white/6 bg-[#111113]">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03]">
                  <Layers3 className="h-5 w-5 text-slate-200" />
                </div>
                <h2 className="mt-6 text-xl font-semibold text-white">Month-based tracker</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">The app view stays locked to a clean monthly grid, with a UI toggle for last month when you need it.</p>
              </CardContent>
            </Card>
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <Card key={highlight.title} className="border-white/6 bg-[#111113]">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03]">
                      <Icon className="h-5 w-5 text-slate-200" />
                    </div>
                    <h2 className="mt-6 text-xl font-semibold text-white">{highlight.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{highlight.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}
