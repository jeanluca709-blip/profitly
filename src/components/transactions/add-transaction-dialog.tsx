"use client";

import { Plus } from "lucide-react";
import type { Category } from "@prisma/client";

import { TransactionForm } from "@/components/transactions/transaction-form";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function AddTransactionDialog({ categories }: { categories: Category[] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4" />
          Add transaction
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Track a new entry</DialogTitle>
          <DialogDescription>Add income or expenses to keep your P&L current.</DialogDescription>
        </DialogHeader>
        <TransactionForm categories={categories} />
      </DialogContent>
    </Dialog>
  );
}
