import { EntryType, Prisma } from "@prisma/client";
import { endOfMonth, endOfYear, startOfMonth, startOfYear } from "date-fns";

import { prisma } from "@/server/prisma";
import type { CategoryInput, TransactionFilterInput, TransactionInput } from "@/lib/validation";

function normalizeTransaction<T extends { amount: Prisma.Decimal | number }>(transaction: T) {
  return {
    ...transaction,
    amount: Number(transaction.amount),
  };
}

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: [{ type: "asc" }, { isDefault: "desc" }, { name: "asc" }],
  });
}

export async function createCategory(input: CategoryInput) {
  return prisma.category.create({
    data: {
      name: input.name.trim(),
      type: input.type,
      isDefault: false,
    },
  });
}

export async function createTransaction(input: TransactionInput) {
  return prisma.transaction.create({
    data: {
      type: input.type,
      title: input.title.trim(),
      amount: new Prisma.Decimal(input.amount),
      categoryId: input.categoryId,
      date: new Date(input.date),
      notes: input.notes?.trim() || null,
    },
  });
}

export async function updateTransaction(id: string, input: TransactionInput) {
  return prisma.transaction.update({
    where: { id },
    data: {
      type: input.type,
      title: input.title.trim(),
      amount: new Prisma.Decimal(input.amount),
      categoryId: input.categoryId,
      date: new Date(input.date),
      notes: input.notes?.trim() || null,
    },
  });
}

export async function deleteTransaction(id: string) {
  return prisma.transaction.delete({
    where: { id },
  });
}

function buildTransactionWhere(filters?: Partial<TransactionFilterInput>) {
  const where: Prisma.TransactionWhereInput = {};

  if (filters?.type) {
    where.type = filters.type as EntryType;
  }

  if (filters?.categoryId) {
    where.categoryId = filters.categoryId;
  }

  if (filters?.from || filters?.to) {
    where.date = {};

    if (filters.from) {
      where.date.gte = new Date(filters.from);
    }

    if (filters.to) {
      where.date.lte = new Date(filters.to);
    }
  }

  return where;
}

export async function getTransactions(filters?: Partial<TransactionFilterInput>) {
  const transactions = await prisma.transaction.findMany({
    where: buildTransactionWhere(filters),
    include: {
      category: true,
    },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });

  return transactions.map(normalizeTransaction);
}

export async function getRecentTransactions(limit = 6) {
  const transactions = await prisma.transaction.findMany({
    include: {
      category: true,
    },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    take: limit,
  });

  return transactions.map(normalizeTransaction);
}

export async function getTransactionsForCurrentMonth() {
  const now = new Date();
  const transactions = await prisma.transaction.findMany({
    where: {
      date: {
        gte: startOfMonth(now),
        lte: endOfMonth(now),
      },
    },
    include: {
      category: true,
    },
  });

  return transactions.map(normalizeTransaction);
}

export async function getTransactionsForYear() {
  const now = new Date();
  const transactions = await prisma.transaction.findMany({
    where: {
      date: {
        gte: startOfYear(now),
        lte: endOfYear(now),
      },
    },
    include: {
      category: true,
    },
    orderBy: { date: "asc" },
  });

  return transactions.map(normalizeTransaction);
}
