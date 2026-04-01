import { PrismaClient, EntryType } from "@prisma/client";
import { subDays } from "date-fns";

const prisma = new PrismaClient();

const defaultCategories = [
  { name: "Consulting", type: EntryType.INCOME, isDefault: true },
  { name: "Product Sales", type: EntryType.INCOME, isDefault: true },
  { name: "Affiliate", type: EntryType.INCOME, isDefault: true },
  { name: "Salary", type: EntryType.INCOME, isDefault: true },
  { name: "Software", type: EntryType.EXPENSE, isDefault: true },
  { name: "Marketing", type: EntryType.EXPENSE, isDefault: true },
  { name: "Payroll", type: EntryType.EXPENSE, isDefault: true },
  { name: "Travel", type: EntryType.EXPENSE, isDefault: true },
  { name: "Operations", type: EntryType.EXPENSE, isDefault: true },
  { name: "Workspace", type: EntryType.EXPENSE, isDefault: true },
];

const demoTransactions = [
  { title: "Q1 strategy advisory", type: EntryType.INCOME, amount: 7200, category: "Consulting", daysAgo: 142, notes: "Retainer from product advisory client." },
  { title: "Annual SaaS renewals", type: EntryType.EXPENSE, amount: 890, category: "Software", daysAgo: 139, notes: "Design, analytics, and bookkeeping stack." },
  { title: "Template pack launch", type: EntryType.INCOME, amount: 3100, category: "Product Sales", daysAgo: 131, notes: "New Notion and finance templates." },
  { title: "Creator affiliate payout", type: EntryType.INCOME, amount: 940, category: "Affiliate", daysAgo: 126, notes: "Quarterly affiliate distribution." },
  { title: "Performance ad sprint", type: EntryType.EXPENSE, amount: 1280, category: "Marketing", daysAgo: 121, notes: "Short campaign to test acquisition." },
  { title: "Operations contractor", type: EntryType.EXPENSE, amount: 2100, category: "Payroll", daysAgo: 114, notes: "Part-time operations support." },
  { title: "Fractional finance retainer", type: EntryType.INCOME, amount: 6400, category: "Consulting", daysAgo: 108, notes: "Monthly retainer invoice paid." },
  { title: "Studio coworking", type: EntryType.EXPENSE, amount: 540, category: "Workspace", daysAgo: 102, notes: "Coworking membership and meeting rooms." },
  { title: "Mini product launch", type: EntryType.INCOME, amount: 4500, category: "Product Sales", daysAgo: 94, notes: "Launch week revenue." },
  { title: "Founder offsite", type: EntryType.EXPENSE, amount: 760, category: "Travel", daysAgo: 87, notes: "Train and hotel for planning week." },
  { title: "Monthly advisory fee", type: EntryType.INCOME, amount: 6800, category: "Consulting", daysAgo: 79, notes: "Invoice cleared on time." },
  { title: "Automation tooling", type: EntryType.EXPENSE, amount: 230, category: "Software", daysAgo: 73, notes: "Workflow automation subscriptions." },
  { title: "March salary draw", type: EntryType.INCOME, amount: 3900, category: "Salary", daysAgo: 66, notes: "Owner salary distribution." },
  { title: "Brand refresh sprint", type: EntryType.EXPENSE, amount: 1750, category: "Marketing", daysAgo: 61, notes: "Freelance motion and visual updates." },
  { title: "Client workshop", type: EntryType.INCOME, amount: 5400, category: "Consulting", daysAgo: 52, notes: "Two-day workshop with product team." },
  { title: "Ops systems cleanup", type: EntryType.EXPENSE, amount: 990, category: "Operations", daysAgo: 46, notes: "Legal, filing, and admin spend." },
  { title: "Spring digital product bundle", type: EntryType.INCOME, amount: 6200, category: "Product Sales", daysAgo: 38, notes: "Bundle promo weekend." },
  { title: "April software stack", type: EntryType.EXPENSE, amount: 410, category: "Software", daysAgo: 32, notes: "Monthly recurring tools." },
  { title: "M&A research sprint", type: EntryType.INCOME, amount: 4800, category: "Consulting", daysAgo: 24, notes: "Short-term diligence support." },
  { title: "Content production", type: EntryType.EXPENSE, amount: 880, category: "Marketing", daysAgo: 19, notes: "Editing and motion support." },
  { title: "Membership payout", type: EntryType.INCOME, amount: 1500, category: "Affiliate", daysAgo: 12, notes: "Partner marketplace distribution." },
  { title: "Workspace renewal", type: EntryType.EXPENSE, amount: 520, category: "Workspace", daysAgo: 9, notes: "Hot desk and booking credits." },
  { title: "Fractional CFO retainer", type: EntryType.INCOME, amount: 7600, category: "Consulting", daysAgo: 5, notes: "Largest client monthly retainer." },
  { title: "Quarterly team meetup", type: EntryType.EXPENSE, amount: 1340, category: "Travel", daysAgo: 2, notes: "Flights and meals for team meetup." }
];

async function main() {
  await prisma.transaction.deleteMany();
  await prisma.category.deleteMany();

  const categories = await Promise.all(
    defaultCategories.map((category) =>
      prisma.category.create({
        data: category,
      }),
    ),
  );

  const categoryMap = new Map(categories.map((category) => [category.name, category.id]));

  await Promise.all(
    demoTransactions.map((transaction) =>
      prisma.transaction.create({
        data: {
          title: transaction.title,
          type: transaction.type,
          amount: transaction.amount,
          date: subDays(new Date(), transaction.daysAgo),
          notes: transaction.notes,
          categoryId: categoryMap.get(transaction.category)!,
        },
      }),
    ),
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
