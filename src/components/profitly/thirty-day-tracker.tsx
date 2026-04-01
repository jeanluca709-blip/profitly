"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { EntryForm } from "@/components/profitly/entry-form";
import { useProfitly } from "@/components/profitly/profitly-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrencyPrecise } from "@/lib/utils";
import { getHeroStats, getMonthTrackerTiles, type ProfitlyEntry } from "@/lib/profitly";

const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function ThirtyDayTracker() {
  const { entries, profile, ui, setTrackerMonthOffset } = useProfitly();
  const trackerMonth = useMemo(() => getMonthTrackerTiles(entries, ui.trackerMonthOffset), [entries, ui.trackerMonthOffset]);
  const hero = useMemo(
    () => getHeroStats(entries, new Date(), profile?.monthlyProfitGoal),
    [entries, profile?.monthlyProfitGoal],
  );
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const [selectedEntry, setSelectedEntry] = useState<ProfitlyEntry | null>(null);
  const [open, setOpen] = useState(false);

  const todayValue = trackerMonth.visibleDays.find((day) => day.isToday)?.value ?? 0;
  const monthTotalValue = trackerMonth.visibleDays.reduce((total, day) => total + day.value, 0);

  function openForDate(date: string) {
    setSelectedDate(date);
    setSelectedEntry(null);
    setOpen(true);
  }

  return (
    <>
      <Card className="overflow-hidden border-white/6 bg-[#111113] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
        <CardHeader className="border-b border-white/6 pb-6">
          <div className="space-y-6">
            <div className="space-y-5">
              <div className="inline-flex items-center rounded-full border border-white/8 bg-[linear-gradient(90deg,rgba(122,92,255,0.12),rgba(59,130,246,0.08),rgba(34,197,94,0.08))] px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-zinc-400">
                Net Profit (30 days)
              </div>
              <div className="space-y-3">
                <div className="inline-flex rounded-[26px] border border-[#22412b] bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.12),rgba(17,17,19,0.02)_70%)] px-5 py-4 shadow-[0_0_60px_rgba(34,197,94,0.12)]">
                  <div>
                    <CardTitle className="text-[2.1rem] font-bold tracking-tight text-white md:text-[3.05rem]">
                      {formatCurrencyPrecise(hero.net)}
                    </CardTitle>
                    <CardDescription className="mt-2 text-[0.95rem] text-[#9ce7b2] drop-shadow-[0_0_10px_rgba(34,197,94,0.16)]">
                      {hero.deltaText}
                    </CardDescription>
                  </div>
                </div>
                <div className="max-w-xl space-y-3">
                  <p className="text-sm text-zinc-300">{hero.goalText}</p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,rgba(34,197,94,0.92),rgba(34,197,94,0.58))] shadow-[0_0_18px_rgba(34,197,94,0.18)]"
                      style={{ width: `${hero.goalProgress * 100}%` }}
                    />
                  </div>
                </div>
                <CardDescription className="max-w-2xl text-base leading-7 text-zinc-400">
                  {trackerMonth.monthLabel}. Tap any date to add or update that day’s P&amp;L.
                </CardDescription>
              </div>
            </div>

            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex min-w-[216px] items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] p-1">
                  <button
                    type="button"
                    onClick={() => setTrackerMonthOffset(ui.trackerMonthOffset - 1)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-[124px] flex-1 px-2 text-center text-sm font-medium text-white">
                    {trackerMonth.monthLabel}
                  </div>
                  <button
                    type="button"
                    onClick={() => setTrackerMonthOffset(ui.trackerMonthOffset + 1)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
                    aria-label="Next month"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={() => openForDate(new Date().toISOString().slice(0, 10))}
                  className="min-w-[136px] justify-center shadow-[0_0_22px_rgba(34,197,94,0.14)]"
                >
                  <Plus className="h-4 w-4" />
                  Add today
                </Button>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="min-w-[136px] rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Today</p>
                  <p className={`mt-2 text-lg font-medium ${todayValue >= 0 ? "text-[#9ce7b2] drop-shadow-[0_0_10px_rgba(34,197,94,0.14)]" : "text-[#f5b2aa]"}`}>
                    {formatCurrencyPrecise(todayValue)}
                  </p>
                </div>
                <div className="min-w-[152px] rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Month total</p>
                  <p className={`mt-2 text-lg font-medium ${monthTotalValue >= 0 ? "text-[#9ce7b2] drop-shadow-[0_0_10px_rgba(34,197,94,0.14)]" : "text-[#f5b2aa]"}`}>
                    {formatCurrencyPrecise(monthTotalValue)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="mb-3 grid grid-cols-7 gap-3">
            {weekLabels.map((label) => (
              <div key={label} className="px-1 text-[11px] uppercase tracking-[0.22em] text-zinc-600">
                {label}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-3">
            {trackerMonth.tiles.map((day) => {
              if (day.isBlank) {
                return <div key={day.key} className="min-h-[108px] rounded-[22px] border border-transparent" />;
              }

              const tone =
                day.value > 0
                  ? "border-[#1f3a28] bg-[linear-gradient(180deg,rgba(34,197,94,0.14),rgba(17,17,19,0.92))] hover:border-[#265536]"
                  : day.value < 0
                    ? "border-[#402323] bg-[linear-gradient(180deg,rgba(239,68,68,0.12),rgba(17,17,19,0.92))] hover:border-[#603030]"
                    : "border-white/6 bg-white/[0.025] hover:border-white/12";

              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => openForDate(day.key)}
                  className={`group min-h-[108px] rounded-[22px] border p-3 text-left transition duration-200 ${tone} ${day.isToday ? "ring-1 ring-white/12" : ""}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="mt-1 text-lg font-medium text-white">{day.shortDate}</p>
                    </div>
                    <span className="text-[10px] text-zinc-600">{day.count || ""}</span>
                  </div>
                  <div className="mt-5">
                    <p className={`text-sm font-medium transition group-hover:translate-x-[1px] ${day.value > 0 ? "text-[#b8efc8] drop-shadow-[0_0_8px_rgba(34,197,94,0.12)]" : day.value < 0 ? "text-[#ffc5bc]" : "text-zinc-500"}`}>
                      {day.count ? formatCurrencyPrecise(day.value) : "Empty"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <EntryForm open={open} onOpenChange={setOpen} defaultDate={selectedDate} entry={selectedEntry} />
    </>
  );
}
