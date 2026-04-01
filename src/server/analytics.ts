import { EntryType, type Category, type Transaction } from "@prisma/client";
import { eachMonthOfInterval, endOfMonth, startOfMonth, subMonths } from "date-fns";

import { amountToNumber, formatMonth } from "@/lib/utils";

type TransactionWithCategory = Transaction & {
  category: Category;
};

function summarizeTotals(transactions: TransactionWithCategory[]) {
  return transactions.reduce(
    (acc, transaction) => {
      const amount = amountToNumber(transaction.amount);

      if (transaction.type === EntryType.INCOME) {
        acc.income += amount;
      } else {
        acc.expenses += amount;
      }

      acc.net = acc.income - acc.expenses;
      return acc;
    },
    { income: 0, expenses: 0, net: 0 },
  );
}

export function buildDashboardSummary(allTransactions: TransactionWithCategory[], monthlyTransactions: TransactionWithCategory[]) {
  const totals = summarizeTotals(allTransactions);
  const currentMonth = summarizeTotals(monthlyTransactions);

  return {
    totals,
    currentMonth,
  };
}

export function buildMonthlyTrend(transactions: TransactionWithCategory[], months = 6) {
  const now = new Date();
  const interval = {
    start: startOfMonth(subMonths(now, months - 1)),
    end: endOfMonth(now),
  };

  return eachMonthOfInterval(interval).map((monthStart) => {
    const monthTransactions = transactions.filter(
      (transaction) =>
        transaction.date >= startOfMonth(monthStart) &&
        transaction.date <= endOfMonth(monthStart),
    );
    const totals = summarizeTotals(monthTransactions);

    return {
      month: formatMonth(monthStart),
      income: totals.income,
      expenses: totals.expenses,
      net: totals.net,
    };
  });
}

export function buildCategoryBreakdown(transactions: TransactionWithCategory[], type?: EntryType) {
  const filtered = type ? transactions.filter((transaction) => transaction.type === type) : transactions;
  const grouped = new Map<string, number>();

  filtered.forEach((transaction) => {
    const current = grouped.get(transaction.category.name) ?? 0;
    grouped.set(transaction.category.name, current + amountToNumber(transaction.amount));
  });

  return [...grouped.entries()]
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function buildIncomeExpenseSplit(transactions: TransactionWithCategory[]) {
  const totals = summarizeTotals(transactions);

  return [
    { name: "Income", value: totals.income },
    { name: "Expenses", value: totals.expenses },
  ];
}

export function buildMonthlySummary(transactions: TransactionWithCategory[]) {
  const grouped = new Map<string, { date: Date; entries: TransactionWithCategory[] }>();

  transactions.forEach((transaction) => {
    const key = formatMonth(transaction.date);
    const group = grouped.get(key) ?? { date: startOfMonth(transaction.date), entries: [] };
    group.entries.push(transaction);
    grouped.set(key, group);
  });

  return [...grouped.entries()]
    .map(([month, group]) => {
      const totals = summarizeTotals(group.entries);
      return {
        month,
        sortDate: group.date,
        ...totals,
      };
    })
    .sort((a, b) => a.sortDate.getTime() - b.sortDate.getTime())
    .map(({ sortDate: _sortDate, ...entry }) => entry);
}
