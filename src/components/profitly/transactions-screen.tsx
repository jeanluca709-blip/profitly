"use client";

import { AppPage } from "@/components/layout/app-page";
import { TransactionList } from "@/components/profitly/transaction-list";

export function TransactionsScreen() {
  return (
    <AppPage
      eyebrow="Entries"
      title="A clean running ledger"
      description="Income and expenses stay in one quiet feed with simple time-window filtering and fast edits."
    >
      <TransactionList title="All entries" description="Use day, week, month, or last 30 days to focus the list." />
    </AppPage>
  );
}
