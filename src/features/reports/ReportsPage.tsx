import { useState, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell,
} from 'recharts';
import { AlertTriangle, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMonthAnalysis } from '../transactions/analyze/useTransactionAnalysis';
import { formatPercentage } from '../transactions/transform/formatters';
import { buildLineChartData, buildCategoryBarData } from '../transactions/transform/chartBuilders';
import { useCurrency } from '../../shared/hooks/useCurrency';

function MonthNav({
  year,
  month,
  onChange,
}: {
  year: number;
  month: number;
  onChange: (y: number, m: number) => void;
}) {
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const now = new Date();
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();

  const prev = () => (month === 0 ? onChange(year - 1, 11) : onChange(year, month - 1));
  const next = () => {
    if (isCurrentMonth) return;
    month === 11 ? onChange(year + 1, 0) : onChange(year, month + 1);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={prev}
        className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-sm font-medium text-gray-700 w-28 text-center">
        {MONTHS[month]} {year}
      </span>
      <button
        onClick={next}
        disabled={isCurrentMonth}
        className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function ReportsPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const { format, symbol } = useCurrency();
  const { totalExpense, totalIncome, expenseByCategory, dailyExpenses } = useMonthAnalysis(year, month);

  const lineData = buildLineChartData(dailyExpenses);
  const barData  = buildCategoryBarData(expenseByCategory);
  const topLeaks = expenseByCategory.slice(0, 6);

  const avgDailySpend = useMemo(() => {
    const activeDays = dailyExpenses.filter((d) => d.amount > 0);
    return activeDays.length > 0
      ? activeDays.reduce((s, d) => s + d.amount, 0) / activeDays.length
      : 0;
  }, [dailyExpenses]);

  const savingsRate =
    totalIncome > 0
      ? Math.max(0, Math.round(((totalIncome - totalExpense) / totalIncome) * 100))
      : null;

  // Compact axis label: ₱10K, ₱1.2M, etc.
  const axisTick = (v: number) =>
    v >= 1_000_000 ? `${symbol}${(v / 1_000_000).toFixed(1)}M`
    : v >= 1_000   ? `${symbol}${(v / 1_000).toFixed(0)}K`
    : `${symbol}${v}`;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-0.5">Spending analysis & money leaks</p>
        </div>
        <MonthNav year={year} month={month} onChange={(y, m) => { setYear(y); setMonth(m); }} />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Spent',   value: format(totalExpense), color: 'text-red-600' },
          { label: 'Total Earned',  value: format(totalIncome),  color: 'text-green-600' },
          {
            label: 'Savings Rate',
            value: savingsRate !== null ? `${savingsRate}%` : '—',
            color: savingsRate !== null && savingsRate >= 20 ? 'text-green-600' : 'text-amber-600',
          },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">{label}</p>
            <p className={`text-xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Daily spending trend */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-700">Daily Spending Trend</h2>
          {avgDailySpend > 0 && (
            <span className="text-xs text-gray-500">
              Avg{' '}
              <span className="font-medium text-gray-700">
                {format(Math.round(avgDailySpend))}
              </span>{' '}
              / active day
            </span>
          )}
        </div>
        {lineData.some((d) => d.Spending > 0) ? (
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} interval={2} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={axisTick} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: number) => [format(Math.round(v * 100)), 'Spent']} />
              <Line
                type="monotone"
                dataKey="Spending"
                stroke="#6366f1"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#6366f1' }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-40 flex items-center justify-center text-gray-400 text-sm">
            No expense data for this period
          </div>
        )}
      </div>

      {/* Money leaks + category bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Money leaks */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h2 className="text-sm font-semibold text-gray-700">Money Leaks</h2>
            <span className="text-xs text-gray-400 ml-auto">Where your money goes</span>
          </div>
          {topLeaks.length === 0 ? (
            <div className="py-10 text-center text-gray-400 text-sm">No expenses recorded</div>
          ) : (
            <div className="space-y-4">
              {topLeaks.map((cat, i) => {
                const pct = Math.round((cat.amount / totalExpense) * 100);
                return (
                  <div key={cat.categoryId}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-4">#{i + 1}</span>
                        <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-gray-800">
                          {format(cat.amount)}
                        </span>
                        <span className="text-xs text-gray-400 ml-1.5">{pct}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
              <div className="pt-3 border-t border-gray-100 flex justify-between text-sm">
                <span className="text-gray-500">Total expenses</span>
                <span className="font-semibold text-red-500">{format(totalExpense)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Category horizontal bar chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-indigo-500" />
            <h2 className="text-sm font-semibold text-gray-700">Category Comparison</h2>
          </div>
          {barData.length === 0 ? (
            <div className="py-10 text-center text-gray-400 text-sm">No expenses recorded</div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData} layout="vertical" barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11 }}
                  tickFormatter={axisTick}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  width={88}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip formatter={(v: number) => [format(Math.round(v * 100)), 'Amount']} />
                <Bar dataKey="Amount" radius={[0, 4, 4, 0]}>
                  {barData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Tip footer */}
      {totalExpense > 0 && topLeaks[0] && (
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <span className="font-medium">{topLeaks[0].name}</span> is your biggest spend this month at{' '}
            <span className="font-medium">{format(topLeaks[0].amount)}</span>{' '}
            ({formatPercentage(topLeaks[0].amount, totalExpense)} of total expenses).{' '}
            {topLeaks[0].amount / totalExpense > 0.4
              ? 'This looks unusually high — worth reviewing.'
              : 'Keep an eye on this category.'}
          </p>
        </div>
      )}
    </div>
  );
}
