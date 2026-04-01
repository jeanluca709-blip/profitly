import { redirect } from "next/navigation";

import {
  isOnboardingComplete,
  mapProfileRow,
  type ProfitlyProfile,
  type ProfitlyProfileRow,
} from "@/lib/profitly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getOptionalServerUser() {
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}

export async function getServerProfile(userId: string) {
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  return mapProfileRow((data as ProfitlyProfileRow | null) ?? null);
}

export async function requireAuthenticatedUser() {
  const user = await getOptionalServerUser();

  if (!user) {
    redirect("/sign-in");
  }

  return user;
}

export async function requireDashboardAccess() {
  const user = await requireAuthenticatedUser();
  const profile = await getServerProfile(user.id);

  if (!isOnboardingComplete(profile)) {
    redirect("/onboarding");
  }

  return { user, profile };
}

export async function redirectAuthenticatedUsers() {
  const user = await getOptionalServerUser();

  if (!user) {
    return {
      user: null,
      profile: null as ProfitlyProfile | null,
    };
  }

  const profile = await getServerProfile(user.id);
  redirect(isOnboardingComplete(profile) ? "/dashboard" : "/onboarding");
}
