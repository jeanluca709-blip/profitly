import { TransactionsScreen } from "@/components/profitly/transactions-screen";
import { requireDashboardAccess } from "@/lib/auth";

export default async function TransactionsPage() {
  await requireDashboardAccess();
  return <TransactionsScreen />;
}
