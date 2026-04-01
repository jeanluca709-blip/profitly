"use client";

import type { FilterWindow } from "@/lib/profitly";

const options: FilterWindow[] = ["day", "week", "month", "last30"];

export function PeriodFilter({
  value,
  onChange,
}: {
  value: FilterWindow;
  onChange: (value: FilterWindow) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-white/8 bg-white/[0.03] p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full px-4 py-2 text-sm capitalize transition ${value === option ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
        >
          {option === "last30" ? "Last 30 days" : option}
        </button>
      ))}
    </div>
  );
}
