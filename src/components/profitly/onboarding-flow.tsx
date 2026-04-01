"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  focusAreaOptions,
  incomeTypeOptions,
  topSpendingOptions,
  trackingMethodOptions,
} from "@/lib/profitly";
import { useProfitly } from "@/components/profitly/profitly-provider";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

type OnboardingAnswers = {
  incomeType: string[];
  focusArea?: string;
  currentTrackingMethod?: string;
  wantsMonthlyGoal?: boolean;
  monthlyProfitGoal?: string;
  topSpendingCategories: string[];
};

const stepCount = 5;

export function OnboardingFlow() {
  const router = useRouter();
  const { refreshRemote } = useProfitly();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    incomeType: [],
    topSpendingCategories: [],
  });

  const progress = useMemo(() => ((step + 1) / stepCount) * 100, [step]);

  function toggleListValue(key: "incomeType" | "topSpendingCategories", value: string) {
    setAnswers((current) => {
      const set = new Set(current[key]);
      if (set.has(value)) {
        set.delete(value);
      } else {
        set.add(value);
      }

      return {
        ...current,
        [key]: Array.from(set),
      };
    });
  }

  function nextStep() {
    setError(null);

    if (step === 0 && answers.incomeType.length === 0) {
      setError("Choose at least one option so Profitly can shape the account around how you earn.");
      return;
    }

    if (step === 3 && answers.wantsMonthlyGoal && !answers.monthlyProfitGoal) {
      setError("Add a monthly goal or choose skip for now.");
      return;
    }

    if (step < stepCount - 1) {
      setStep((current) => current + 1);
    }
  }

  function previousStep() {
    setError(null);
    setStep((current) => Math.max(0, current - 1));
  }

  async function completeOnboarding() {
    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured yet. Add the public URL and publishable key first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/sign-in");
        router.refresh();
        return;
      }

      const monthlyGoal =
        answers.wantsMonthlyGoal && answers.monthlyProfitGoal
          ? Number(answers.monthlyProfitGoal)
          : null;

      const payload = {
        id: user.id,
        income_type: Array.isArray(answers.incomeType) ? answers.incomeType : [],
        focus_area: answers.focusArea ?? null,
        current_tracking_method: answers.currentTrackingMethod ?? null,
        monthly_profit_goal: Number.isFinite(monthlyGoal) ? monthlyGoal : null,
        top_spending_categories: Array.isArray(answers.topSpendingCategories)
          ? answers.topSpendingCategories
          : [],
      };

      const { error: upsertError } = await supabase.from("profiles").upsert(payload);

      if (upsertError) {
        console.error("Profitly onboarding save failed", {
          code: upsertError.code,
          message: upsertError.message,
          details: upsertError.details,
          hint: upsertError.hint,
          payload,
        });
        throw upsertError;
      }

      await refreshRemote();
      router.replace("/dashboard");
      router.refresh();
    } catch (caughtError) {
      console.error("Profitly onboarding submit error", caughtError);
      const nextError =
        caughtError instanceof Error ? caughtError.message : "Something went wrong.";
      setError(nextError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,92,255,0.12),transparent_22%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.08),transparent_18%),radial-gradient(circle_at_70%_0%,rgba(34,197,94,0.08),transparent_24%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <Card className="w-full max-w-2xl border-white/6 bg-[#111113] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <CardContent className="space-y-10 p-6 sm:p-10">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-zinc-500">
                <span>Onboarding</span>
                <span>
                  {step + 1}/{stepCount}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,rgba(122,92,255,0.65),rgba(59,130,246,0.65),rgba(34,197,94,0.72))] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="min-h-[300px] space-y-6">
              {step === 0 ? (
                <>
                  <div className="space-y-3 text-center">
                    <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Most important</p>
                    <h1 className="text-3xl font-semibold tracking-tight text-white">How do you make money?</h1>
                    <p className="text-base text-zinc-400">Pick everything that fits. This helps Profitly shape categories and the account defaults.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {incomeTypeOptions.map((option) => {
                      const selected = answers.incomeType.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleListValue("incomeType", option)}
                          className={`rounded-[22px] border px-4 py-4 text-left transition ${
                            selected
                              ? "border-[#254231] bg-[linear-gradient(180deg,rgba(34,197,94,0.14),rgba(17,17,19,0.92))] text-white"
                              : "border-white/8 bg-white/[0.025] text-zinc-300 hover:bg-white/[0.045]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}

              {step === 1 ? (
                <>
                  <div className="space-y-3 text-center">
                    <h1 className="text-3xl font-semibold tracking-tight text-white">What do you want to focus on most?</h1>
                    <p className="text-base text-zinc-400">We’ll keep this in the profile so the dashboard can grow around it later.</p>
                  </div>
                  <div className="grid gap-3">
                    {focusAreaOptions.map((option) => {
                      const selected = answers.focusArea === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setAnswers((current) => ({ ...current, focusArea: option }))}
                          className={`rounded-[22px] border px-4 py-4 text-left transition ${
                            selected
                              ? "border-white/12 bg-white text-black"
                              : "border-white/8 bg-white/[0.025] text-zinc-300 hover:bg-white/[0.045]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <div className="space-y-3 text-center">
                    <h1 className="text-3xl font-semibold tracking-tight text-white">How do you currently track your money?</h1>
                    <p className="text-base text-zinc-400">This gives us context without changing the clean workflow you already have.</p>
                  </div>
                  <div className="grid gap-3">
                    {trackingMethodOptions.map((option) => {
                      const selected = answers.currentTrackingMethod === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setAnswers((current) => ({
                              ...current,
                              currentTrackingMethod: option,
                            }))
                          }
                          className={`rounded-[22px] border px-4 py-4 text-left transition ${
                            selected
                              ? "border-white/12 bg-white text-black"
                              : "border-white/8 bg-white/[0.025] text-zinc-300 hover:bg-white/[0.045]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <div className="space-y-3 text-center">
                    <h1 className="text-3xl font-semibold tracking-tight text-white">Do you have a monthly profit goal?</h1>
                    <p className="text-base text-zinc-400">This will power the goal line in your dashboard hero right away.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          wantsMonthlyGoal: true,
                        }))
                      }
                      className={`rounded-[22px] border px-4 py-4 text-left transition ${
                        answers.wantsMonthlyGoal
                          ? "border-white/12 bg-white text-black"
                          : "border-white/8 bg-white/[0.025] text-zinc-300 hover:bg-white/[0.045]"
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          wantsMonthlyGoal: false,
                          monthlyProfitGoal: "",
                        }))
                      }
                      className={`rounded-[22px] border px-4 py-4 text-left transition ${
                        answers.wantsMonthlyGoal === false
                          ? "border-white/12 bg-white text-black"
                          : "border-white/8 bg-white/[0.025] text-zinc-300 hover:bg-white/[0.045]"
                      }`}
                    >
                      No
                    </button>
                  </div>
                  {answers.wantsMonthlyGoal ? (
                    <div className="mx-auto max-w-sm space-y-3">
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="5000"
                        value={answers.monthlyProfitGoal ?? ""}
                        onChange={(event) =>
                          setAnswers((current) => ({
                            ...current,
                            monthlyProfitGoal: event.target.value,
                          }))
                        }
                      />
                      <p className="text-center text-sm text-zinc-500">You can update this anytime in settings.</p>
                    </div>
                  ) : null}
                </>
              ) : null}

              {step === 4 ? (
                <>
                  <div className="space-y-3 text-center">
                    <h1 className="text-3xl font-semibold tracking-tight text-white">What do you spend the most on?</h1>
                    <p className="text-base text-zinc-400">Pick what matters now. We’ll keep the setup flexible.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {topSpendingOptions.map((option) => {
                      const selected = answers.topSpendingCategories.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleListValue("topSpendingCategories", option)}
                          className={`rounded-[22px] border px-4 py-4 text-left transition ${
                            selected
                              ? "border-[#254231] bg-[linear-gradient(180deg,rgba(34,197,94,0.14),rgba(17,17,19,0.92))] text-white"
                              : "border-white/8 bg-white/[0.025] text-zinc-300 hover:bg-white/[0.045]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}
            </div>

            {error ? <p className="text-sm text-[#f5b2aa]">{error}</p> : null}

            <div className="flex items-center justify-between gap-3">
              <Button type="button" variant="ghost" onClick={previousStep} disabled={step === 0 || loading}>
                Back
              </Button>
              <div className="flex items-center gap-3">
                {step !== 0 && step < stepCount - 1 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      if (step === 3) {
                        setAnswers((current) => ({
                          ...current,
                          wantsMonthlyGoal: false,
                          monthlyProfitGoal: "",
                        }));
                      }
                      nextStep();
                    }}
                    disabled={loading}
                  >
                    Skip
                  </Button>
                ) : null}
                {step < stepCount - 1 ? (
                  <Button type="button" onClick={nextStep} disabled={loading}>
                    Continue
                  </Button>
                ) : (
                  <Button type="button" onClick={() => void completeOnboarding()} disabled={loading}>
                    {loading ? "Finishing..." : "Finish onboarding"}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
