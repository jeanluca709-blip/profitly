import { EntryType, type Category, type Transaction } from "@prisma/client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrencyPrecise, formatDate, amountToNumber } from "@/lib/utils";

type TransactionWithCategory = Transaction & { category: Category };

export function RecentTransactions({ transactions }: { transactions: TransactionWithCategory[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent transactions</CardTitle>
        <CardDescription>Latest manual entries flowing into your P&L.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex flex-col gap-3 rounded-3xl border border-white/6 bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <p className="font-medium text-white">{transaction.title}</p>
                <Badge tone={transaction.type === EntryType.INCOME ? "positive" : "negative"}>{transaction.type.toLowerCase()}</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-400">
                {transaction.category.name} · {formatDate(transaction.date)}
              </p>
            </div>
            <p className={transaction.type === EntryType.INCOME ? "text-emerald-200" : "text-rose-200"}>
              {transaction.type === EntryType.INCOME ? "+" : "-"}
              {formatCurrencyPrecise(amountToNumber(transaction.amount))}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
