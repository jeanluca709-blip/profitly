import {
  addDays,
  addMonths,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  getDay,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subDays,
} from "date-fns";

import { formatCurrencyPrecise } from "@/lib/utils";

export type EntryType = "income" | "expense";
export type FilterWindow = "day" | "week" | "month" | "last30";

export type ProfitlyEntry = {
  id: string;
  userId: string;
  date: string;
  amount: number;
  type: EntryType;
  category?: string;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ProfitlyEntryInput = Omit<ProfitlyEntry, "id" | "userId" | "createdAt" | "updatedAt">;

export type ProfitlyProfile = {
  id: string;
  createdAt: string;
  incomeType: string[];
  focusArea?: string;
  currentTrackingMethod?: string;
  monthlyProfitGoal?: number | null;
  topSpendingCategories: string[];
};

export type ProfitlyProfileRow = {
  id: string;
  created_at: string;
  income_type?: string[] | null;
  focus_area?: string | null;
  current_tracking_method?: string | null;
  monthly_profit_goal?: number | string | null;
  top_spending_categories?: string[] | null;
};

export type ProfitlyTransactionRow = {
  id: string;
  user_id: string;
  date: string;
  amount: number | string;
  type: EntryType;
  category?: string | null;
  note?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export type ProfitlyUIState = {
  trackerMonthOffset: number;
};

export const UI_STORAGE_KEY = "profitly.ui.v2";

export const incomeTypeOptions = [
  "Reselling (Depop, eBay, etc.)",
  "Ecommerce (Shopify, brand)",
  "Trading (stocks, crypto, options)",
  "Freelance / services",
  "Content / social media",
  "Job / salary",
  "Other",
] as const;

export const focusAreaOptions = [
  "Increasing profit",
  "Reducing expenses",
  "Tracking everything clearly",
  "Growing my income streams",
] as const;

export const trackingMethodOptions = [
  "I don’t track it",
  "Notes app",
  "Spreadsheet",
  "Another app",
  "In my head",
] as const;

export const topSpendingOptions = [
  "Inventory",
  "Ads / marketing",
  "Food / personal",
  "Software / tools",
  "Subscriptions",
  "Other",
] as const;

const defaultCategories = [
  "Client work",
  "Consulting",
  "Product",
  "Software",
  "Tools",
  "Travel",
  "Meals",
  "Workspace",
  "Freelance",
  "Inventory",
  "Ads / marketing",
  "Subscriptions",
];

function createSeedEntry(
  userId: string,
  amount: number,
  type: EntryType,
  daysAgo: number,
  category?: string,
  note?: string,
): ProfitlyEntry {
  const date = subDays(new Date(), daysAgo);
  const iso = date.toISOString();

  return {
    id: crypto.randomUUID(),
    userId,
    amount,
    type,
    date: format(date, "yyyy-MM-dd"),
    category,
    note,
    createdAt: iso,
    updatedAt: iso,
  };
}

export function buildDemoEntries(userId: string): ProfitlyEntry[] {
  return [
    createSeedEntry(userId, 860, "income", 29, "Consulting", "Intro strategy call"),
    createSeedEntry(userId, 120, "expense", 27, "Software", "Domain and hosting"),
    createSeedEntry(userId, 440, "income", 26, "Freelance", "Design sprint deposit"),
    createSeedEntry(userId, 64, "expense", 24, "Meals", "Coffee meeting"),
    createSeedEntry(userId, 980, "income", 23, "Client work", "Weekly invoice"),
    createSeedEntry(userId, 210, "expense", 22, "Tools", "Automation subscription"),
    createSeedEntry(userId, 320, "income", 20, "Product", "Template sales"),
    createSeedEntry(userId, 86, "expense", 19, "Travel", "Rides and transit"),
    createSeedEntry(userId, 1120, "income", 17, "Consulting", "Workshop session"),
    createSeedEntry(userId, 145, "expense", 16, "Software", "Analytics stack"),
    createSeedEntry(userId, 510, "income", 14, "Freelance", "Landing page sprint"),
    createSeedEntry(userId, 92, "expense", 12, "Workspace", "Cowork day pass"),
    createSeedEntry(userId, 730, "income", 10, "Client work", "Product advisory"),
    createSeedEntry(userId, 55, "expense", 8, "Meals"),
    createSeedEntry(userId, 260, "income", 7, "Product", "Mini digital launch"),
    createSeedEntry(userId, 110, "expense", 6, "Tools", "Design plugin"),
    createSeedEntry(userId, 940, "income", 4, "Consulting", "Monthly retainer"),
    createSeedEntry(userId, 70, "expense", 3, "Travel"),
    createSeedEntry(userId, 180, "expense", 1, "Software", "Month-end renewals"),
    createSeedEntry(userId, 640, "income", 0, "Client work", "Today invoice"),
  ];
}

export function mapTransactionRow(row: ProfitlyTransactionRow): ProfitlyEntry {
  return {
    id: row.id,
    userId: row.user_id,
    date: row.date,
    amount: Number(row.amount),
    type: row.type,
    category: row.category ?? undefined,
    note: row.note ?? undefined,
    createdAt: row.created_at ?? undefined,
    updatedAt: row.updated_at ?? undefined,
  };
}

export function mapProfileRow(row: ProfitlyProfileRow | null): ProfitlyProfile | null {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    createdAt: row.created_at,
    incomeType: row.income_type ?? [],
    focusArea: row.focus_area ?? undefined,
    currentTrackingMethod: row.current_tracking_method ?? undefined,
    monthlyProfitGoal: row.monthly_profit_goal === null || row.monthly_profit_goal === undefined
      ? null
      : Number(row.monthly_profit_goal),
    topSpendingCategories: row.top_spending_categories ?? [],
  };
}

export function toTransactionInsert(input: ProfitlyEntryInput, userId: string) {
  return {
    user_id: userId,
    date: input.date,
    amount: Number(input.amount),
    type: input.type,
    category: input.category ?? null,
    note: input.note ?? null,
  };
}

export function isOnboardingComplete(profile: ProfitlyProfile | null) {
  return Boolean(profile?.id);
}

export function getCategoryOptions(profile: ProfitlyProfile | null) {
  return Array.from(
    new Set([
      ...defaultCategories,
      ...(profile?.topSpendingCategories ?? []),
      ...(profile?.incomeType ?? []),
    ]),
  )
    .map((value) => value.trim())
    .filter(Boolean);
}

export function getEntrySignedAmount(entry: ProfitlyEntry) {
  return entry.type === "income" ? entry.amount : -entry.amount;
}

export function sumEntries(entries: ProfitlyEntry[]) {
  return entries.reduce((total, entry) => total + getEntrySignedAmount(entry), 0);
}

export function getIncome(entries: ProfitlyEntry[]) {
  return entries
    .filter((entry) => entry.type === "income")
    .reduce((total, entry) => total + entry.amount, 0);
}

export function getExpenses(entries: ProfitlyEntry[]) {
  return entries
    .filter((entry) => entry.type === "expense")
    .reduce((total, entry) => total + entry.amount, 0);
}

export function getWindowLabel(window: FilterWindow) {
  if (window === "day") return "Today";
  if (window === "week") return "This week";
  if (window === "month") return "This month";
  return "Last 30 days";
}

export function getEntriesForWindow(entries: ProfitlyEntry[], window: FilterWindow, now = new Date()) {
  const today = startOfDay(now);

  if (window === "day") {
    return entries.filter((entry) => isSameDay(new Date(entry.date), today));
  }

  if (window === "week") {
    return entries.filter((entry) =>
      isWithinInterval(new Date(entry.date), {
        start: startOfWeek(today, { weekStartsOn: 1 }),
        end: endOfWeek(today, { weekStartsOn: 1 }),
      }),
    );
  }

  if (window === "month") {
    return entries.filter((entry) =>
      isWithinInterval(new Date(entry.date), {
        start: startOfMonth(today),
        end: endOfMonth(today),
      }),
    );
  }

  return entries.filter((entry) =>
    isWithinInterval(new Date(entry.date), {
      start: startOfDay(subDays(today, 29)),
      end: endOfDay(today),
    }),
  );
}

export function getSummary(entries: ProfitlyEntry[], now = new Date()) {
  return {
    today: sumEntries(getEntriesForWindow(entries, "day", now)),
    week: sumEntries(getEntriesForWindow(entries, "week", now)),
    month: sumEntries(getEntriesForWindow(entries, "month", now)),
    total: sumEntries(entries),
  };
}

export function getTrackerMonthMeta(monthOffset = 0, now = new Date()) {
  const baseDate = addMonths(now, monthOffset);
  const monthStart = startOfMonth(baseDate);
  const monthEnd = endOfMonth(baseDate);
  const daysInMonth = monthEnd.getDate();
  const leadingBlankDays = (getDay(monthStart) + 6) % 7;

  return {
    monthOffset,
    baseDate,
    monthStart,
    monthEnd,
    monthLabel: format(baseDate, "MMMM yyyy"),
    daysInMonth,
    leadingBlankDays,
  };
}

export function getMonthTrackerTiles(entries: ProfitlyEntry[], monthOffset = 0, now = new Date()) {
  const meta = getTrackerMonthMeta(monthOffset, now);
  const blanks = Array.from({ length: meta.leadingBlankDays }, (_, index) => ({
    key: `blank-${index}`,
    isBlank: true as const,
  }));

  const days = Array.from({ length: meta.daysInMonth }, (_, index) => {
    const date = addDays(meta.monthStart, index);
    const dayEntries = entries.filter((entry) => isSameDay(new Date(entry.date), date));
    const value = sumEntries(dayEntries);

    return {
      key: format(date, "yyyy-MM-dd"),
      isBlank: false as const,
      date,
      shortDay: format(date, "EEE"),
      shortDate: format(date, "d"),
      label: format(date, "MMM d"),
      value,
      count: dayEntries.length,
      entries: dayEntries,
      isToday: isSameDay(date, now),
      isCurrentMonth: isSameMonth(date, now),
    };
  });

  return {
    ...meta,
    tiles: [...blanks, ...days],
    visibleDays: days,
  };
}

export function getHeroStats(entries: ProfitlyEntry[], now = new Date(), goal?: number | null) {
  const currentWindow = entries.filter((entry) =>
    isWithinInterval(new Date(entry.date), {
      start: startOfDay(subDays(now, 29)),
      end: endOfDay(now),
    }),
  );

  const previousWindow = entries.filter((entry) =>
    isWithinInterval(new Date(entry.date), {
      start: startOfDay(subDays(now, 59)),
      end: endOfDay(subDays(now, 30)),
    }),
  );

  const net = sumEntries(currentWindow);
  const previousNet = sumEntries(previousWindow);

  let deltaText = "No change from last month";

  if (previousNet === 0) {
    deltaText = net === 0 ? "No change from last month" : "No profit recorded last month";
  } else {
    const percentChange = ((net - previousNet) / Math.abs(previousNet)) * 100;
    const rounded = Math.round(percentChange);
    deltaText = `${rounded >= 0 ? "+" : ""}${rounded}% from last month`;
  }

  if (!goal || goal <= 0) {
    return {
      net,
      previousNet,
      deltaText,
      goal: null,
      goalProgress: 0,
      goalText: "Set a monthly goal in settings to track progress here.",
    };
  }

  const remainingToGoal = goal - net;
  const goalText =
    remainingToGoal > 0
      ? `You’re ${formatCurrencyPrecise(remainingToGoal)} away from your ${formatCurrencyPrecise(goal)} goal`
      : `You’re ${formatCurrencyPrecise(Math.abs(remainingToGoal))} above your ${formatCurrencyPrecise(goal)} goal`;

  return {
    net,
    previousNet,
    deltaText,
    goal,
    goalProgress: Math.max(0, Math.min(net / goal, 1)),
    goalText,
  };
}

export function sortEntriesNewest(entries: ProfitlyEntry[]) {
  return [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function formatEntryDate(date: string) {
  return format(new Date(date), "EEE, MMM d");
}
