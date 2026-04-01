import { EntryType, type Category } from "@prisma/client";

import { createCategoryAction } from "@/app/actions";
import { FormSubmit } from "@/components/transactions/form-submit";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function CategoryForm({ categories }: { categories: Category[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Categories</CardTitle>
        <CardDescription>Default categories are included, and you can add your own custom buckets anytime.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid gap-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between rounded-3xl border border-white/6 bg-white/[0.03] px-4 py-3">
              <div>
                <p className="font-medium text-white">{category.name}</p>
                <p className="text-sm text-slate-400">{category.type.toLowerCase()}</p>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                {category.isDefault ? "Default" : "Custom"}
              </span>
            </div>
          ))}
        </div>

        <form action={createCategoryAction} className="space-y-4 rounded-[28px] border border-white/6 bg-white/[0.03] p-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Add custom category</h3>
            <p className="mt-1 text-sm text-slate-400">Keep reporting flexible without changing the core model.</p>
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-slate-300">Name</label>
            <Input name="name" placeholder="Education" required />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-slate-300">Type</label>
            <Select name="type" defaultValue={EntryType.EXPENSE}>
              <option value={EntryType.INCOME}>Income</option>
              <option value={EntryType.EXPENSE}>Expense</option>
            </Select>
          </div>
          <FormSubmit label="Create category" pendingLabel="Creating..." />
        </form>
      </CardContent>
    </Card>
  );
}
