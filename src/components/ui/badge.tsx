import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "neutral",
  children,
}: {
  className?: string;
  tone?: "neutral" | "positive" | "negative";
  children: ReactNode;
}) {
  const toneClass =
    tone === "positive"
      ? "bg-emerald-400/15 text-emerald-200 border-emerald-400/20"
      : tone === "negative"
        ? "bg-rose-400/15 text-rose-200 border-rose-400/20"
        : "bg-white/5 text-slate-300 border-white/10";

  return <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-medium", toneClass, className)}>{children}</span>;
}
