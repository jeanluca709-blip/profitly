import Link from "next/link";
import type { Category } from "@prisma/client";
import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function TransactionFilters({
  categories,
  values,
}: {
  categories: Category[];
  values: {
    type?: string;
    categoryId?: string;
    from?: string;
    to?: string;
  };
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Filter transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-4">
          <Select name="type" defaultValue={values.type ?? ""}>
            <option value="">All types</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </Select>
          <Select name="categoryId" defaultValue={values.categoryId ?? ""}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
          <Input name="from" type="date" defaultValue={values.from ?? ""} />
          <Input name="to" type="date" defaultValue={values.to ?? ""} />
          <div className="md:col-span-4 flex flex-wrap gap-3">
            <Button type="submit" variant="secondary">
              Apply filters
            </Button>
            <Button asChild variant="ghost">
              <Link href="/transactions">
                <SearchX className="h-4 w-4" />
                Clear
              </Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
