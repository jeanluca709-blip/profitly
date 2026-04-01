"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { EntryForm } from "@/components/profitly/entry-form";
import { PeriodFilter } from "@/components/profitly/period-filter";
import { useProfitly } from "@/components/profitly/profitly-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  formatEntryDate,
  getEntriesForWindow,
  getWindowLabel,
  sortEntriesNewest,
  type FilterWindow,
  type ProfitlyEntry,
} from "@/lib/profitly";
import { formatCurrencyPrecise } from "@/lib/utils";

export function TransactionList({
  title = "Transaction feed",
  description = "Newest first, with just enough detail to stay useful.",
  limit,
}: {
  title?: string;
  description?: string;
  limit?: number;
}) {
  const { entries } = useProfitly();
  const [filter, setFilter] = useState<FilterWindow>("last30");
  const [editing, setEditing] = useState<ProfitlyEntry | null>(null);
  const [open, setOpen] = useState(false);

  const filteredEntries = useMemo(() => {
    const scoped = sortEntriesNewest(getEntriesForWindow(entries, filter));
    return typeof limit === "number" ? scoped.slice(0, limit) : scoped;
  }, [entries, filter, limit]);

  return (
    <>
      <Card className="border-white/6 bg-[#121214]">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PeriodFilter value={filter} onChange={setFilter} />
              <Button onClick={() => setOpen(true)} className="shadow-[0_0_22px_rgba(34,197,94,0.14)]">
                <Plus className="h-4 w-4" />
                Add entry
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredEntries.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-white/10 px-5 py-8 text-center text-sm text-zinc-500">
              No entries in {getWindowLabel(filter).toLowerCase()}.
            </div>
          ) : null}

          {filteredEntries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => {
                setEditing(entry);
                setOpen(true);
              }}
              className="flex w-full flex-col gap-3 rounded-[24px] border border-white/6 bg-white/[0.025] px-4 py-4 text-left transition hover:border-white/12 hover:bg-white/[0.035] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-white">{entry.category || (entry.type === "income" ? "Income" : "Expense")}</p>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] ${entry.type === "income" ? "bg-[#18251d] text-[#9ce7b2]" : "bg-[#261717] text-[#f0b2aa]"}`}>
                    {entry.type}
                  </span>
                </div>
                <p className="text-sm text-zinc-500">{formatEntryDate(entry.date)}</p>
                {entry.note ? <p className="text-sm text-zinc-400">{entry.note}</p> : null}
              </div>
              <p className={`text-lg font-medium ${entry.type === "income" ? "text-[#b8efc8] drop-shadow-[0_0_10px_rgba(34,197,94,0.14)]" : "text-[#ffc5bc]"}`}>
                {entry.type === "income" ? "+" : "-"}
                {formatCurrencyPrecise(entry.amount)}
              </p>
            </button>
          ))}
        </CardContent>
      </Card>

      <EntryForm
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setEditing(null);
        }}
        entry={editing}
      />
    </>
  );
}
