"use client";

import { Database, LogOut, RefreshCcw, ShieldCheck, Target } from "lucide-react";
import { useRouter } from "next/navigation";

import { useProfitly } from "@/components/profitly/profitly-provider";
import { AppPage } from "@/components/layout/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsScreen() {
  const router = useRouter();
  const { resetDemo, entries, profile, signOut, saving, user } = useProfitly();

  return (
    <AppPage
      eyebrow="Settings"
      title="Account and storage"
      description="Profitly now stores your data in Supabase, with the same calm interface and room to grow into exports, insights, and richer account settings."
    >
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Card className="border-white/6 bg-[#121214]">
          <CardHeader>
            <CardTitle>Current storage mode</CardTitle>
            <CardDescription>Your account now syncs through Supabase, while keeping the app itself light and focused.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[24px] border border-white/6 bg-white/[0.025] p-4">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-zinc-300" />
                <div>
                  <p className="font-medium text-white">Supabase account</p>
                  <p className="text-sm text-zinc-500">{user?.email ?? "Signed-in user"} with {entries.length} saved entries.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[24px] border border-white/6 bg-white/[0.025] p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-zinc-300" />
                <div>
                  <p className="font-medium text-white">Prepared for row-level security</p>
                  <p className="text-sm text-zinc-500">Transactions and profile data are already scoped per user so RLS policies can stay straightforward.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[24px] border border-white/6 bg-white/[0.025] p-4">
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-zinc-300" />
                <div>
                  <p className="font-medium text-white">Monthly profit goal</p>
                  <p className="text-sm text-zinc-500">
                    {profile?.monthlyProfitGoal ? `${profile.monthlyProfitGoal.toLocaleString()} target set from onboarding.` : "No goal set yet. You can add one during onboarding or directly in Supabase for now."}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/6 bg-[#121214]">
          <CardHeader>
            <CardTitle>Account actions</CardTitle>
            <CardDescription>Restore sample entries for this account or sign out without touching the dashboard layout.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={() => void resetDemo()} disabled={saving}>
              <RefreshCcw className="h-4 w-4" />
              {saving ? "Restoring..." : "Restore sample entries"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                void signOut().then(() => {
                  router.replace("/");
                  router.refresh();
                });
              }}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
            <p className="text-sm leading-6 text-zinc-500">This replaces the current browser data with the original Profitly sample entries.</p>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
