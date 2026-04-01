"use client";

import { Settings2 } from "lucide-react";

import { useProfitly } from "@/components/profitly/profitly-provider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function UISettingsFab() {
  const { resetDemo, resetTrackerMonthOffset, ui, saving } = useProfitly();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="secondary"
          size="icon"
          className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full border border-white/8 bg-[#151518]/95 shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur"
          aria-label="Interface settings"
        >
          <Settings2 className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md border-white/8 bg-[#111113]">
        <DialogHeader>
          <DialogTitle>Interface settings</DialogTitle>
          <DialogDescription>Small display preferences for the main dashboard.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-3">
            <p className="text-sm font-medium text-white">Interface</p>
            <div className="grid gap-2">
              <button
                type="button"
                onClick={resetTrackerMonthOffset}
                className={`rounded-[20px] border px-4 py-3 text-left transition ${ui.trackerMonthOffset === 0 ? "border-white/12 bg-white text-black" : "border-white/8 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.05]"}`}
              >
                Reset to current month
              </button>
              <button
                type="button"
                onClick={() => void resetDemo()}
                disabled={saving}
                className="rounded-[20px] border border-white/8 bg-white/[0.03] px-4 py-3 text-left text-zinc-300 transition hover:bg-white/[0.05]"
              >
                {saving ? "Restoring sample entries..." : "Restore sample entries"}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
