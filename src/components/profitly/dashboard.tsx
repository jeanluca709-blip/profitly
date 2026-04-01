"use client";

import { ThirtyDayTracker } from "@/components/profitly/thirty-day-tracker";
import { SummaryCards } from "@/components/profitly/summary-cards";
import { TransactionList } from "@/components/profitly/transaction-list";
import { useProfitly } from "@/components/profitly/profitly-provider";
import { AppPage } from "@/components/layout/app-page";

export function Dashboard() {
  const { ready } = useProfitly();

  return (
    <AppPage
      eyebrow="Profitly"
      title="Personal profit and loss"
      description="Tracker, summary, and ledger."
    >
      {!ready ? <DashboardSkeleton /> : null}
      {ready ? (
        <>
          <ThirtyDayTracker />
          <SummaryCards />
          <TransactionList title="Recent entries" description="Tap any row to edit. Filters stay focused on time windows that matter." limit={8} />
        </>
      ) : null}
    </AppPage>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-[360px] animate-pulse rounded-[32px] bg-white/[0.04]" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-[28px] bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
}
