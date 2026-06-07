import { useState } from 'react';
import { TrendingUp, TrendingDown, Wallet, Activity, Plus } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer,
} from 'recharts';
import StatCard from '../../shared/components/StatCard';
import { useMonthAnalysis, useSixMonthTrend, useRecentTransactions } from '../transactions/analyze/useTransactionAnalysis';
import { formatDate } from '../transactions/transform/formatters';
import { buildBarChartData, buildPieChartData } from '../transactions/transform/chartBuilders';
import { useBudgetStore } from '../../db/store';
import { useCurrency } from '../../shared/hooks/useCurrency';
import TransactionForm from '../transactions/write/TransactionForm';

export default function DashboardPage() {
  const [showForm, setShowForm] = useState(false);
  const { format, symbol } = useCurrency();

  const now = new Date();
  const { totalIncome, totalExpense, netBalance, expenseByCategory } = useMonthAnalysis(
    now.getFullYear(),
    now.getMonth()
  );
  const trend = useSixMonthTrend();
  const recent = useRecentTransactions(8);
  const { transactions, categories } = useBudgetStore();

  const barData = buildBarChartData(trend);
  const pieData = buildPieChartData(expenseByCategory);

  const getCategoryName  = (id: string) => categories.find((c) => c.id === id)?.name  ?? 'Unknown';
  const getCategoryColor = (id: string) => categories.find((c) => c.id === id)?.color ?? '#6b7280';

  const monthLabel = now.toLocaleString('default', { month: 'long', year: 'numeric' });

  // Chart axis tick: show symbol + compact number  e.g. ₱10K
  const axisTick = (v: number) =>
    v >= 1_000_000 ? `${symbol}${(v / 1_000_000).toFixed(1)}M`
    : v >= 1_000   ? `${symbol}${(v / 1_000).toFixed(0)}K`
    : `${symbol}${v}`;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">{monthLabel}</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Transaction
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Income"      value={format(totalIncome)}          subtitle="This month"                             icon={TrendingUp}  variant="income"                              />
        <StatCard title="Expenses"    value={format(totalExpense)}          subtitle="This month"                             icon={TrendingDown} variant="expense"                            />
        <StatCard title="Net Balance" value={format(Math.abs(netBalance))}  subtitle={netBalance >= 0 ? 'Surplus' : 'Deficit'} icon={Wallet}      variant={netBalance >= 0 ? 'balance' : 'expense'} />
        <StatCard title="Total Records" value={String(transactions.length)} subtitle="All time"                               icon={Activity}    variant="default"                            />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 6-month bar chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Income vs Expenses — Last 6 Months</h2>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={barData} barGap={4} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={axisTick} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v: number, name: string) => [format(Math.round(v * 100)), name]}
              />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="Income"   fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut pie — expense breakdown */}
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Expense Breakdown</h2>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={72}
                    dataKey="value"
                    strokeWidth={2}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [format(Math.round(v * 100)), 'Amount']} />
                </PieChart>
              </ResponsiveContainer>

              <div className="mt-3 space-y-1.5">
                {expenseByCategory.slice(0, 5).map((c) => (
                  <div key={c.categoryId} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                      <span className="text-gray-600 truncate">{c.name}</span>
                    </div>
                    <span className="font-medium text-gray-800 ml-2 flex-shrink-0">{format(c.amount)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
              No expenses this month
            </div>
          )}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-700">Recent Transactions</h2>
          <span className="text-xs text-gray-400">Latest 8 entries</span>
        </div>

        {recent.length === 0 ? (
          <div className="py-14 text-center text-gray-400 text-sm">
            No transactions yet. Click "Add Transaction" to start tracking.
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {recent.map((t) => (
              <li key={t.id} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: getCategoryColor(t.categoryId) }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
                    <p className="text-xs text-gray-400">
                      {getCategoryName(t.categoryId)} · {formatDate(t.date)}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-sm font-semibold flex-shrink-0 ml-4 ${
                    t.type === 'income' ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  {t.type === 'income' ? '+' : '−'}{format(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Add transaction modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-xl">
            <h2 className="text-base font-semibold text-gray-900 mb-5">New Transaction</h2>
            <TransactionForm onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
