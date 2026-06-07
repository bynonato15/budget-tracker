// Pure functions: take analyzed data → return recharts-ready arrays.
// No API calls, no side effects.

export const buildBarChartData = (
  trend: Array<{ month: string; income: number; expense: number }>
) =>
  trend.map(({ month, income, expense }) => ({
    month,
    Income: +(income / 100).toFixed(2),
    Expenses: +(expense / 100).toFixed(2),
  }));

export const buildPieChartData = (
  categories: Array<{ name: string; amount: number; color: string }>
) =>
  categories.map(({ name, amount, color }) => ({
    name,
    value: +(amount / 100).toFixed(2),
    fill: color,
  }));

export const buildLineChartData = (
  daily: Array<{ day: string; amount: number }>
) =>
  daily.map(({ day, amount }) => ({
    day,
    Spending: +(amount / 100).toFixed(2),
  }));

export const buildCategoryBarData = (
  categories: Array<{ name: string; amount: number; color: string }>
) =>
  categories.slice(0, 6).map(({ name, amount, color }) => ({
    name,
    Amount: +(amount / 100).toFixed(2),
    fill: color,
  }));
