"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { isOnboardingComplete, mapProfileRow, type ProfitlyProfileRow } from "@/lib/profitly";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "sign-in" | "create-account" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured yet. Add the public URL and publishable key first.");
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "sign-in") {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          throw signInError;
        }

        const { data: profileData } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .maybeSingle();

        const profile = mapProfileRow((profileData as ProfitlyProfileRow | null) ?? null);
        router.replace(isOnboardingComplete(profile) ? "/dashboard" : "/onboarding");
        router.refresh();
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        throw signUpError;
      }

      if (!data.session) {
        setMessage("Account created. Check your email to confirm your account, then sign in.");
        router.replace("/sign-in");
        router.refresh();
        return;
      }

      router.replace("/onboarding");
      router.refresh();
    } catch (caughtError) {
      const nextError =
        caughtError instanceof Error ? caughtError.message : "Something went wrong.";
      setError(nextError);
    } finally {
      setLoading(false);
    }
  }

  const title = mode === "sign-in" ? "Sign in" : "Create account";
  const description =
    mode === "sign-in"
      ? "Continue into your Profitly dashboard."
      : "Create a Profitly account and set up your tracker.";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,92,255,0.12),transparent_22%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.08),transparent_18%),radial-gradient(circle_at_70%_0%,rgba(34,197,94,0.08),transparent_24%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md border-white/6 bg-[#111113] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-[linear-gradient(135deg,rgba(122,92,255,0.18),rgba(59,130,246,0.12),rgba(34,197,94,0.12))] text-lg font-semibold text-white">
              P
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-2">
                <label className="text-sm text-zinc-300">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  disabled={loading}
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-zinc-300">Password</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
                  required
                  disabled={loading}
                />
              </div>

              {error ? <p className="text-sm text-[#f5b2aa]">{error}</p> : null}
              {message ? <p className="text-sm text-[#b8efc8]">{message}</p> : null}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Please wait..." : title}
              </Button>

              <p className="text-center text-sm text-zinc-500">
                {mode === "sign-in" ? (
                  <>
                    New here?{" "}
                    <Link href="/create-account" className="text-zinc-200 transition hover:text-white">
                      Create account
                    </Link>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <Link href="/sign-in" className="text-zinc-200 transition hover:text-white">
                      Sign in
                    </Link>
                  </>
                )}
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
