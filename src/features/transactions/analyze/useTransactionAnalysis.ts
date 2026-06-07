import { useMemo } from 'react';
import { startOfMonth, endOfMonth, subMonths, format, isWithinInterval, eachDayOfInterval } from 'date-fns';
import { useBudgetStore } from '../../../db/store';
import { parseLocalDate } from '../../../shared/utils/dates';

// Returns analysis data for a specific calendar month.
// All derived values computed from persisted store state — never from form/UI state (WAT: Analyze).
export function useMonthAnalysis(year: number, month: number) {
  const transactions = useBudgetStore((s) => s.transactions);
  const categories = useBudgetStore((s) => s.categories);

  const monthStart = useMemo(() => startOfMonth(new Date(year, month)), [year, month]);
  const monthEnd = useMemo(() => endOfMonth(monthStart), [monthStart]);

  const monthTransactions = useMemo(
    () =>
      transactions.filter((t) =>
        isWithinInterval(parseLocalDate(t.date), { start: monthStart, end: monthEnd })
      ),
    [transactions, monthStart, monthEnd]
  );

  const totalIncome = useMemo(
    () => monthTransactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0),
    [monthTransactions]
  );

  const totalExpense = useMemo(
    () => monthTransactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    [monthTransactions]
  );

  const expenseByCategory = useMemo(() => {
    const map = new Map<string, number>();
    monthTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => map.set(t.categoryId, (map.get(t.categoryId) ?? 0) + t.amount));

    return Array.from(map.entries())
      .map(([categoryId, amount]) => {
        const cat = categories.find((c) => c.id === categoryId);
        return { categoryId, name: cat?.name ?? 'Unknown', color: cat?.color ?? '#6b7280', amount };
      })
      .sort((a, b) => b.amount - a.amount);
  }, [monthTransactions, categories]);

  const dailyExpenses = useMemo(() => {
    const map = new Map<string, number>();
    monthTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => map.set(t.date, (map.get(t.date) ?? 0) + t.amount));

    return eachDayOfInterval({ start: monthStart, end: monthEnd }).map((day) => {
      const key = format(day, 'yyyy-MM-dd');
      return { date: key, day: format(day, 'd'), amount: map.get(key) ?? 0 };
    });
  }, [monthTransactions, monthStart, monthEnd]);

  return {
    monthTransactions,
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
    expenseByCategory,
    dailyExpenses,
  };
}

// Returns 6-month income/expense trend for the bar chart.
export function useSixMonthTrend() {
  const transactions = useBudgetStore((s) => s.transactions);

  return useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const date = subMonths(now, 5 - i);
      const start = startOfMonth(date);
      const end = endOfMonth(date);
      const monthTxns = transactions.filter((t) =>
        isWithinInterval(parseLocalDate(t.date), { start, end })
      );
      return {
        month: format(date, 'MMM yy'),
        income: monthTxns.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0),
        expense: monthTxns.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
      };
    });
  }, [transactions]);
}

// Returns the 5 most recent transactions (sorted by date then createdAt).
export function useRecentTransactions(limit = 5) {
  const transactions = useBudgetStore((s) => s.transactions);
  return useMemo(
    () =>
      [...transactions]
        .sort((a, b) => {
          if (b.date !== a.date) return b.date.localeCompare(a.date);
          return b.createdAt.localeCompare(a.createdAt);
        })
        .slice(0, limit),
    [transactions, limit]
  );
}
