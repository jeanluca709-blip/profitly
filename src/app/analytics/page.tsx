import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireDashboardAccess } from "@/lib/auth";

export default async function AnalyticsPage() {
  await requireDashboardAccess();
  return (
    <AppPage
      eyebrow="Future"
      title="Analytics are intentionally not the center."
      description="Profitly is currently optimized around the 30-day tracker and a clean ledger. Richer graphs and AI insights can layer in later without changing the product’s calm core."
    >
      <Card className="border-white/6 bg-[#121214]">
        <CardHeader>
          <CardTitle>Reserved for deeper reporting</CardTitle>
          <CardDescription>The current experience prioritizes daily consistency and a focused manual workflow.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-7 text-zinc-400">
          <p>Future additions can include trend charts, AI insights, exports, and tax views.</p>
          <p>For now, the primary product experience lives on the dashboard tracker and the transactions ledger.</p>
        </CardContent>
      </Card>
    </AppPage>
  );
}
