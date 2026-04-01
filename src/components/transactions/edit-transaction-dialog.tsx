"use client";

import type { Category, Transaction } from "@prisma/client";
import { Pencil } from "lucide-react";

import { TransactionForm } from "@/components/transactions/transaction-form";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function EditTransactionDialog({
  transaction,
  categories,
}: {
  transaction: Transaction & { category: Category };
  categories: Category[];
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Pencil className="h-4 w-4" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit transaction</DialogTitle>
          <DialogDescription>Adjust the entry and Profitly will recompute your analytics automatically.</DialogDescription>
        </DialogHeader>
        <TransactionForm categories={categories} transaction={transaction} />
      </DialogContent>
    </Dialog>
  );
}
