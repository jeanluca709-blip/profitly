import { EntryType, type Category, type Transaction } from "@prisma/client";

import { createTransactionAction, updateTransactionAction } from "@/app/actions";
import { FormSubmit } from "@/components/transactions/form-submit";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { amountToNumber } from "@/lib/utils";

type TransactionWithCategory = Transaction & { category: Category };

export function TransactionForm({
  categories,
  transaction,
}: {
  categories: Category[];
  transaction?: TransactionWithCategory;
}) {
  const action = transaction ? updateTransactionAction.bind(null, transaction.id) : createTransactionAction;
  const selectedType = transaction?.type ?? EntryType.EXPENSE;
  const categoryOptions = categories.filter((category) => category.type === selectedType);

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-2">
        <label className="text-sm text-slate-300">Type</label>
        <Select name="type" defaultValue={selectedType}>
          <option value={EntryType.INCOME}>Income</option>
          <option value={EntryType.EXPENSE}>Expense</option>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Title</label>
          <Input name="title" defaultValue={transaction?.title} placeholder="Client retainer" required />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Amount</label>
          <Input name="amount" type="number" step="0.01" min="0" defaultValue={transaction ? amountToNumber(transaction.amount) : undefined} placeholder="2500" required />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Category</label>
          <Select name="categoryId" defaultValue={transaction?.categoryId ?? categoryOptions[0]?.id} required>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name} ({category.type.toLowerCase()})
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-300">Date</label>
          <Input
            name="date"
            type="date"
            defaultValue={transaction ? new Date(transaction.date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10)}
            required
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label className="text-sm text-slate-300">Notes</label>
        <Textarea name="notes" defaultValue={transaction?.notes ?? ""} placeholder="Optional context for this entry" />
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <FormSubmit label={transaction ? "Save changes" : "Add transaction"} pendingLabel={transaction ? "Saving..." : "Adding..."} />
      </div>
    </form>
  );
}
