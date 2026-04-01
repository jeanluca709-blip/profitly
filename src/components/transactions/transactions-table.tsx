import { EntryType, type Category, type Transaction } from "@prisma/client";

import { DeleteTransactionForm } from "@/components/transactions/delete-transaction-form";
import { EditTransactionDialog } from "@/components/transactions/edit-transaction-dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { amountToNumber, formatCurrencyPrecise, formatDate } from "@/lib/utils";

type TransactionWithCategory = Transaction & { category: Category };

export function TransactionsTable({
  transactions,
  categories,
}: {
  transactions: TransactionWithCategory[];
  categories: Category[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All transactions</CardTitle>
        <CardDescription>Filter, edit, and maintain the entries behind your dashboard.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="hidden overflow-hidden rounded-[24px] border border-white/6 lg:block">
          <Table>
            <thead className="bg-white/[0.03]">
              <tr>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium text-white">{transaction.title}</TableCell>
                  <TableCell>
                    <Badge tone={transaction.type === EntryType.INCOME ? "positive" : "negative"}>{transaction.type.toLowerCase()}</Badge>
                  </TableCell>
                  <TableCell>{transaction.category.name}</TableCell>
                  <TableCell>{formatDate(transaction.date)}</TableCell>
                  <TableCell className="max-w-[220px] truncate text-slate-400">{transaction.notes || "—"}</TableCell>
                  <TableCell className={`text-right ${transaction.type === EntryType.INCOME ? "text-emerald-200" : "text-rose-200"}`}>
                    {transaction.type === EntryType.INCOME ? "+" : "-"}
                    {formatCurrencyPrecise(amountToNumber(transaction.amount))}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <EditTransactionDialog transaction={transaction} categories={categories} />
                      <DeleteTransactionForm id={transaction.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </div>

        <div className="grid gap-3 lg:hidden">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="rounded-[24px] border border-white/6 bg-white/[0.03] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-white">{transaction.title}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {transaction.category.name} · {formatDate(transaction.date)}
                  </p>
                </div>
                <Badge tone={transaction.type === EntryType.INCOME ? "positive" : "negative"}>{transaction.type.toLowerCase()}</Badge>
              </div>
              <p className={`mt-4 text-lg ${transaction.type === EntryType.INCOME ? "text-emerald-200" : "text-rose-200"}`}>
                {transaction.type === EntryType.INCOME ? "+" : "-"}
                {formatCurrencyPrecise(amountToNumber(transaction.amount))}
              </p>
              {transaction.notes ? <p className="mt-2 text-sm text-slate-400">{transaction.notes}</p> : null}
              <div className="mt-4 flex gap-2">
                <EditTransactionDialog transaction={transaction} categories={categories} />
                <DeleteTransactionForm id={transaction.id} />
              </div>
            </div>
          ))}
        </div>

        {transactions.length === 0 ? <p className="rounded-3xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-400">No transactions match the selected filters.</p> : null}
      </CardContent>
    </Card>
  );
}
