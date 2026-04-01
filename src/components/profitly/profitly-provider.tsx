"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";

import {
  buildDemoEntries,
  mapProfileRow,
  mapTransactionRow,
  toTransactionInsert,
  UI_STORAGE_KEY,
  type ProfitlyEntry,
  type ProfitlyEntryInput,
  type ProfitlyProfile,
  type ProfitlyProfileRow,
  type ProfitlyTransactionRow,
  type ProfitlyUIState,
} from "@/lib/profitly";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type ProfitlyContextValue = {
  entries: ProfitlyEntry[];
  profile: ProfitlyProfile | null;
  ready: boolean;
  saving: boolean;
  ui: ProfitlyUIState;
  user: User | null;
  addEntry: (input: ProfitlyEntryInput) => Promise<void>;
  updateEntry: (id: string, input: ProfitlyEntryInput) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  resetDemo: () => Promise<void>;
  refreshRemote: () => Promise<void>;
  setTrackerMonthOffset: (offset: number) => void;
  resetTrackerMonthOffset: () => void;
  signOut: () => Promise<void>;
};

const ProfitlyContext = createContext<ProfitlyContextValue | null>(null);
const profileSelect =
  "id, created_at, income_type, focus_area, current_tracking_method, monthly_profit_goal, top_spending_categories";

function persistUI(ui: ProfitlyUIState) {
  window.localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(ui));
}

export function ProfitlyProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<ProfitlyEntry[]>([]);
  const [profile, setProfile] = useState<ProfitlyProfile | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [ui, setUI] = useState<ProfitlyUIState>({
    trackerMonthOffset: 0,
  });
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);

  async function loadRemoteState(currentUser: User) {
    const supabase = createSupabaseBrowserClient();
    const [{ data: profileData }, { data: transactionData }] = await Promise.all([
      supabase
        .from("profiles")
        .select(profileSelect)
        .eq("id", currentUser.id)
        .maybeSingle(),
      supabase
        .from("transactions")
        .select("*")
        .eq("user_id", currentUser.id)
        .order("date", { ascending: false })
        .order("created_at", { ascending: false }),
    ]);

    const nextProfile = mapProfileRow((profileData as ProfitlyProfileRow | null) ?? null);

    if (nextProfile && nextProfile.monthlyProfitGoal === null) {
      console.info("Profitly profile loaded but monthly_profit_goal is null", {
        userId: currentUser.id,
        profile: nextProfile,
      });
    }

    setProfile(nextProfile);
    setEntries(((transactionData as ProfitlyTransactionRow[] | null) ?? []).map(mapTransactionRow));
  }

  useEffect(() => {
    const storedUI = window.localStorage.getItem(UI_STORAGE_KEY);

    if (storedUI) {
      try {
        setUI(JSON.parse(storedUI) as ProfitlyUIState);
      } catch {
        persistUI({ trackerMonthOffset: 0 });
      }
    } else {
      persistUI({ trackerMonthOffset: 0 });
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setEntries([]);
      setProfile(null);
      setUser(null);
      setReady(true);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    let active = true;

    async function loadSessionState() {
      setReady(false);

      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!active) {
        return;
      }

      setUser(currentUser);

      if (!currentUser) {
        setEntries([]);
        setProfile(null);
        setReady(true);
        return;
      }

      if (!active) {
        return;
      }

      await loadRemoteState(currentUser);

      if (!active) {
        return;
      }

      setReady(true);
    }

    void loadSessionState();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void loadSessionState();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<ProfitlyContextValue>(
    () => ({
      entries,
      profile,
      ready,
      saving,
      ui,
      user,
      addEntry: async (input) => {
        if (!user || !isSupabaseConfigured()) {
          return;
        }

        setSaving(true);

        try {
          const supabase = createSupabaseBrowserClient();
          const payload = toTransactionInsert(input, user.id);
          const { data, error } = await supabase
            .from("transactions")
            .insert(payload)
            .select("*")
            .single();

          if (error) {
            throw error;
          }

          setEntries((current) => [mapTransactionRow(data as ProfitlyTransactionRow), ...current]);
        } finally {
          setSaving(false);
        }
      },
      updateEntry: async (id, input) => {
        if (!user || !isSupabaseConfigured()) {
          return;
        }

        setSaving(true);

        try {
          const supabase = createSupabaseBrowserClient();
          const { data, error } = await supabase
            .from("transactions")
            .update({
              date: input.date,
              amount: Number(input.amount),
              type: input.type,
              category: input.category ?? null,
              note: input.note ?? null,
            })
            .eq("id", id)
            .eq("user_id", user.id)
            .select("*")
            .single();

          if (error) {
            throw error;
          }

          setEntries((current) =>
            current.map((entry) =>
              entry.id === id ? mapTransactionRow(data as ProfitlyTransactionRow) : entry,
            ),
          );
        } finally {
          setSaving(false);
        }
      },
      deleteEntry: async (id) => {
        if (!user || !isSupabaseConfigured()) {
          return;
        }

        setSaving(true);

        try {
          const supabase = createSupabaseBrowserClient();
          const { error } = await supabase
            .from("transactions")
            .delete()
            .eq("id", id)
            .eq("user_id", user.id);

          if (error) {
            throw error;
          }

          setEntries((current) => current.filter((entry) => entry.id !== id));
        } finally {
          setSaving(false);
        }
      },
      resetDemo: async () => {
        if (!user || !isSupabaseConfigured()) {
          return;
        }

        setSaving(true);

        try {
          const supabase = createSupabaseBrowserClient();
          const demoEntries = buildDemoEntries(user.id);
          const rows = demoEntries.map((entry) => ({
            user_id: entry.userId,
            date: entry.date,
            amount: entry.amount,
            type: entry.type,
            category: entry.category ?? null,
            note: entry.note ?? null,
          }));

          const { error: deleteError } = await supabase
            .from("transactions")
            .delete()
            .eq("user_id", user.id);

          if (deleteError) {
            throw deleteError;
          }

          const { data, error: insertError } = await supabase
            .from("transactions")
            .insert(rows)
            .select("*");

          if (insertError) {
            throw insertError;
          }

          setEntries(((data as ProfitlyTransactionRow[] | null) ?? []).map(mapTransactionRow));
        } finally {
          setSaving(false);
        }
      },
      refreshRemote: async () => {
        if (!user || !isSupabaseConfigured()) {
          setEntries([]);
          setProfile(null);
          return;
        }

        await loadRemoteState(user);
      },
      setTrackerMonthOffset: (offset) => {
        const next = { trackerMonthOffset: offset };
        setUI(next);
        persistUI(next);
      },
      resetTrackerMonthOffset: () => {
        const next = { trackerMonthOffset: 0 };
        setUI(next);
        persistUI(next);
      },
      signOut: async () => {
        if (!isSupabaseConfigured()) {
          return;
        }

        const supabase = createSupabaseBrowserClient();
        await supabase.auth.signOut();
        setEntries([]);
        setProfile(null);
        setUser(null);
      },
    }),
    [entries, profile, ready, saving, ui, user],
  );

  return (
    <ProfitlyContext.Provider value={value}>{children}</ProfitlyContext.Provider>
  );
}

export function useProfitly() {
  const context = useContext(ProfitlyContext);

  if (!context) {
    throw new Error("useProfitly must be used inside ProfitlyProvider");
  }

  return context;
}
