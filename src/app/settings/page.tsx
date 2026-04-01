import { SettingsScreen } from "@/components/profitly/settings-screen";
import { requireDashboardAccess } from "@/lib/auth";

export default async function SettingsPage() {
  await requireDashboardAccess();
  return <SettingsScreen />;
}
