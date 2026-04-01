import { Dashboard } from "@/components/profitly/dashboard";
import { requireDashboardAccess } from "@/lib/auth";

export default async function DashboardPage() {
  await requireDashboardAccess();
  return <Dashboard />;
}
