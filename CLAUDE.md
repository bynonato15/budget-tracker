# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal Budget Tracker — a React SPA that records daily income/expenses, persists data in the browser's localStorage, and visualizes spending patterns through an analytics dashboard. No backend or database server required.

## WAT Architecture

Every feature is implemented in three layers. Never short-circuit this pipeline — components must not read form state to compute totals or update charts.

| Layer | Location | Responsibility |
|-------|----------|----------------|
| **Write** | `write/` | Validate user input (Zod), mutate the store. Single source of truth for data entry. |
| **Analyze** | `analyze/` | Derive computed values (totals, category breakdowns, trends) from persisted store state using `useMemo`. No API calls. |
| **Transform** | `transform/` | Pure functions that convert analyzed data into display strings (`formatCurrency`) or chart-ready arrays (`buildBarChartData`). No side effects. |

## Commands

```bash
npm install          # first-time setup
npm run dev          # dev server at http://localhost:5173
npm run build        # production build (tsc + vite)
npm run typecheck    # type check without emitting
npm test             # vitest
npm run test:watch   # vitest watch mode
npm run lint         # eslint
```

## Project Structure

```
src/
  db/
    types.ts          — Transaction, Category interfaces
    store.ts          — Zustand store (persisted to localStorage as 'budget-tracker-v1')
    seeds.ts          — Default category list loaded on first run
  features/
    transactions/
      write/          — TransactionForm.tsx, transactionSchema.ts (Zod)
      analyze/        — useTransactionAnalysis.ts (useMonthAnalysis, useSixMonthTrend, useRecentTransactions)
      transform/      — formatters.ts, chartBuilders.ts
      TransactionsPage.tsx
    dashboard/
      DashboardPage.tsx
    reports/
      ReportsPage.tsx
  shared/
    components/       — Layout.tsx (sidebar nav), StatCard.tsx
    utils/
      dates.ts        — parseLocalDate() avoids UTC midnight timezone bugs
```

## Key Conventions

- **Amounts**: integers (cents) everywhere in the store and analysis. Only `formatCurrency` and `fromCents` convert for display/forms.
- **Dates**: stored as `YYYY-MM-DD` strings. Always use `parseLocalDate()` (not `parseISO`) to avoid UTC midnight timezone-shift bugs.
- **Persistence**: Zustand `persist` middleware writes to `localStorage` under key `budget-tracker-v1`. Clearing localStorage resets all data.
- **Mutations**: all writes go through store actions (`addTransaction`, `updateTransaction`, `deleteTransaction`). No direct state manipulation in components.
- **Chart data**: build chart arrays in `transform/chartBuilders.ts` — never inline in JSX. This keeps chart logic testable and separate from rendering.

## Tech Stack

React 18 · TypeScript · Vite · Tailwind CSS 3 · Recharts 2 · Zustand 4 · React Hook Form · Zod · date-fns 3 · Lucide React · React Router 6
