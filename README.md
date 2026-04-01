# Profitly

Profitly is a premium personal P&L tracker built with Next.js, TypeScript, Tailwind CSS, and Supabase. The current app keeps the existing dashboard design intact while adding authentication, onboarding, and account-backed transaction storage.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth
- Supabase Postgres
- shadcn-style component primitives

## Environment variables

Copy `.env.example` to `.env` and fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Use the publishable key from Supabase, not a service role key.

## Supabase setup

1. Create a Supabase project.
2. Open the SQL editor.
3. Run [supabase/schema.sql](/Users/lucadeleon/Documents/New%20project/supabase/schema.sql).
4. In Authentication settings, make sure email/password auth is enabled.
5. If you want account creation to go straight into onboarding without email confirmation, disable email confirmation for local testing.

The SQL file creates:

- `profiles`
- `transactions`
- row-level security policies scoped to `auth.uid()`
- `updated_at` triggers

## Local setup

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env` and add your Supabase values.
3. Install dependencies:

```bash
npm install
```

4. Start the app:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Auth flow

- Logged out users land on `/`
- `Sign in` goes to `/sign-in`
- `Create account` goes to `/create-account`
- New users go from account creation to `/onboarding`
- Returning users with completed onboarding go straight to `/dashboard`

## Onboarding data

The onboarding flow stores these profile fields per user:

- `income_type`
- `focus_area`
- `current_tracking_method`
- `monthly_profit_goal`
- `top_spending_categories`

The monthly goal feeds directly into the dashboard hero goal line and progress bar.

## Routes

- `/` landing page
- `/sign-in`
- `/create-account`
- `/onboarding`
- `/dashboard`
- `/transactions`
- `/analytics`
- `/settings`

## Notes

- The dashboard UI is intentionally preserved; Supabase is layered under the existing visual system.
- Browser UI preferences such as tracker month offset still live locally because they are presentation state, not account data.
- Prisma files remain in the repo from the earlier local MVP, but the active app now uses Supabase for auth and persistence.

## Next best features

- Editable profile and monthly goal in settings
- CSV import/export
- Recurring transactions
- Richer analytics and trend graphs
- AI insights
- Tax and export workflows
