import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompactCurrency, formatCurrency } from "@/lib/utils";

const icons = {
  income: ArrowUpRight,
  expenses: ArrowDownRight,
  net: Wallet,
};

export function MetricCard({
  title,
  value,
  hint,
  tone = "neutral",
  icon = "net",
  compact = false,
}: {
  title: string;
  value: number;
  hint: string;
  tone?: "positive" | "negative" | "neutral";
  icon?: "income" | "expenses" | "net";
  compact?: boolean;
}) {
  const Icon = icons[icon];
  const accent =
    tone === "positive"
      ? "bg-emerald-400/15 text-emerald-200"
      : tone === "negative"
        ? "bg-rose-400/15 text-rose-200"
        : "bg-white/10 text-slate-200";

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <CardTitle className="mt-3 text-3xl">{compact ? formatCompactCurrency(value) : formatCurrency(value)}</CardTitle>
        </div>
        <div className={`rounded-2xl p-3 ${accent}`}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-400">{hint}</p>
      </CardContent>
    </Card>
  );
}
