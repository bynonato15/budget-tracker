import { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { useBudgetStore } from '../../db/store';
import TransactionForm from './write/TransactionForm';
import { formatDate } from './transform/formatters';
import { useCurrency } from '../../shared/hooks/useCurrency';
import type { Transaction } from '../../db/types';

export default function TransactionsPage() {
  const { transactions, categories, deleteTransaction } = useBudgetStore();
  const { format } = useCurrency();

  const [showForm, setShowForm] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | undefined>();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [filterCategory, setFilterCategory] = useState('');

  const filtered = useMemo(() => {
    return [...transactions]
      .filter((t) => {
        if (filterType !== 'all' && t.type !== filterType) return false;
        if (filterCategory && t.categoryId !== filterCategory) return false;
        if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [transactions, filterType, filterCategory, search]);

  const getCategoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? 'Unknown';
  const getCategoryColor = (id: string) => categories.find((c) => c.id === id)?.color ?? '#6b7280';

  const handleEdit = (tx: Transaction) => {
    setEditTx(tx);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this transaction? This cannot be undone.')) {
      deleteTransaction(id);
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditTx(undefined);
  };

  const selectClass =
    'px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none';

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Transaction
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by description…"
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as typeof filterType)}
            className={selectClass}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className={selectClass}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {(search || filterType !== 'all' || filterCategory) && (
            <button
              onClick={() => { setSearch(''); setFilterType('all'); setFilterCategory(''); }}
              className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">
            {transactions.length === 0
              ? 'No transactions yet. Add your first one!'
              : 'No results match your filters.'}
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Date', 'Description', 'Category', 'Amount', ''].map((h) => (
                  <th
                    key={h}
                    className={`px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide ${
                      h === 'Amount' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-5 py-3 text-sm text-gray-500 whitespace-nowrap">
                    {formatDate(t.date)}
                  </td>
                  <td className="px-5 py-3 text-sm font-medium text-gray-800 max-w-xs truncate">
                    {t.description}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        backgroundColor: getCategoryColor(t.categoryId) + '22',
                        color: getCategoryColor(t.categoryId),
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: getCategoryColor(t.categoryId) }}
                      />
                      {getCategoryName(t.categoryId)}
                    </span>
                  </td>
                  <td
                    className={`px-5 py-3 text-sm font-semibold text-right whitespace-nowrap ${
                      t.type === 'income' ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '−'}{format(t.amount)}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(t)}
                        className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-xs text-gray-400 text-right">
        {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
        {filtered.length !== transactions.length && ` of ${transactions.length} total`}
      </p>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-xl">
            <h2 className="text-base font-semibold text-gray-900 mb-5">
              {editTx ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <TransactionForm onClose={handleClose} editTransaction={editTx} />
          </div>
        </div>
      )}
    </div>
  );
}
