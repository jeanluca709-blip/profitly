"use client";

import { useEffect, useState } from "react";

import { useProfitly } from "@/components/profitly/profitly-provider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getCategoryOptions, type ProfitlyEntry } from "@/lib/profitly";

type EntryFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultDate?: string;
  entry?: ProfitlyEntry | null;
};

export function EntryForm({ open, onOpenChange, defaultDate, entry }: EntryFormProps) {
  const { addEntry, updateEntry, deleteEntry, profile, saving } = useProfitly();
  const [type, setType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const categories = getCategoryOptions(profile);

  useEffect(() => {
    if (entry) {
      setType(entry.type);
      setAmount(String(entry.amount));
      setCategory(entry.category ?? "");
      setNote(entry.note ?? "");
      setDate(entry.date.slice(0, 10));
      return;
    }

    setType("income");
    setAmount("");
    setCategory("");
    setNote("");
    setDate(defaultDate ?? new Date().toISOString().slice(0, 10));
  }, [defaultDate, entry, open]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAmount = Number(amount);
    if (!numericAmount) return;

    const payload = {
      amount: numericAmount,
      type,
      date,
      category: category || undefined,
      note: note || undefined,
    } as const;

    if (entry) {
      await updateEntry(entry.id, payload);
    } else {
      await addEntry(payload);
    }

    onOpenChange(false);
  }

  async function handleDelete() {
    if (!entry) return;
    await deleteEntry(entry.id);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg border-white/8 bg-[#101012]">
        <DialogHeader>
          <DialogTitle>{entry ? "Edit entry" : "Add entry"}</DialogTitle>
          <DialogDescription>Keep the update quick. The tracker and summaries adjust immediately.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-[20px] bg-white/[0.03] p-1">
            <button
              type="button"
              onClick={() => setType("income")}
              disabled={saving}
              className={`rounded-2xl px-4 py-3 text-sm transition ${type === "income" ? "bg-[#1a1f1b] text-[#d3f7dd]" : "text-zinc-400"}`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() => setType("expense")}
              disabled={saving}
              className={`rounded-2xl px-4 py-3 text-sm transition ${type === "expense" ? "bg-[#211616] text-[#ffd4d0]" : "text-zinc-400"}`}
            >
              Expense
            </button>
          </div>

          <div className="grid gap-2">
            <label className="text-sm text-zinc-300">Amount</label>
            <Input value={amount} onChange={(event) => setAmount(event.target.value)} type="number" min="0" step="0.01" placeholder="0.00" required disabled={saving} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm text-zinc-300">Date</label>
              <Input value={date} onChange={(event) => setDate(event.target.value)} type="date" required disabled={saving} />
            </div>
            <div className="grid gap-2">
              <label className="text-sm text-zinc-300">Category</label>
              <Select value={category} onChange={(event) => setCategory(event.target.value)} disabled={saving}>
                <option value="">No category</option>
                {categories.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm text-zinc-300">Note</label>
            <Textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Optional context" disabled={saving} />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <div>
              {entry ? (
                <Button type="button" variant="ghost" onClick={() => void handleDelete()} disabled={saving}>
                  Delete
                </Button>
              ) : null}
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={saving}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>{saving ? "Saving..." : entry ? "Save changes" : "Save entry"}</Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
