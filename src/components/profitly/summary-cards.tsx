"use client";

import { useMemo } from "react";

import { useProfitly } from "@/components/profitly/profitly-provider";
import { Card, CardContent } from "@/components/ui/card";
import { getSummary } from "@/lib/profitly";
import { formatCurrencyPrecise } from "@/lib/utils";

const labels = [
  { key: "today", title: "Today’s P&L", caption: "Current day" },
  { key: "week", title: "This Week", caption: "Monday to now" },
  { key: "month", title: "This Month", caption: "Calendar month" },
  { key: "total", title: "Total Net Profit", caption: "All entries" },
] as const;

export function SummaryCards() {
  const { entries } = useProfitly();
  const summary = useMemo(() => getSummary(entries), [entries]);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {labels.map((item) => {
        const value = summary[item.key];
        const tone = value >= 0 ? "text-[#b8efc8] drop-shadow-[0_0_10px_rgba(34,197,94,0.14)]" : "text-[#ffc5bc]";
        return (
          <Card key={item.key} className="border-white/6 bg-[#121214]">
            <CardContent className="p-5">
              <p className="text-sm text-zinc-500">{item.title}</p>
              <p className={`mt-4 text-2xl font-medium ${tone}`}>{formatCurrencyPrecise(value)}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-600">{item.caption}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
