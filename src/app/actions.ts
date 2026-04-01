"use server";

import { revalidatePath } from "next/cache";

import { categorySchema, transactionSchema } from "@/lib/validation";
import { createCategory, createTransaction, deleteTransaction, updateTransaction } from "@/server/repositories";

function revalidateApp() {
  ["/dashboard", "/transactions", "/analytics", "/settings"].forEach((path) => revalidatePath(path));
}

export async function createTransactionAction(formData: FormData) {
  const parsed = transactionSchema.parse({
    type: formData.get("type"),
    title: formData.get("title"),
    amount: formData.get("amount"),
    categoryId: formData.get("categoryId"),
    date: formData.get("date"),
    notes: formData.get("notes"),
  });

  await createTransaction(parsed);
  revalidateApp();
}

export async function updateTransactionAction(id: string, formData: FormData) {
  const parsed = transactionSchema.parse({
    type: formData.get("type"),
    title: formData.get("title"),
    amount: formData.get("amount"),
    categoryId: formData.get("categoryId"),
    date: formData.get("date"),
    notes: formData.get("notes"),
  });

  await updateTransaction(id, parsed);
  revalidateApp();
}

export async function deleteTransactionAction(id: string) {
  await deleteTransaction(id);
  revalidateApp();
}

export async function createCategoryAction(formData: FormData) {
  const parsed = categorySchema.parse({
    name: formData.get("name"),
    type: formData.get("type"),
  });

  await createCategory(parsed);
  revalidateApp();
}
