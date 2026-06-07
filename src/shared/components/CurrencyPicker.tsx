import { useState, useMemo } from 'react';
import { Search, Check, X, Globe } from 'lucide-react';
import { CURRENCIES, type CurrencyConfig } from '../utils/currencies';
import { useBudgetStore } from '../../db/store';

interface Props {
  onClose: () => void;
}

export default function CurrencyPicker({ onClose }: Props) {
  const { currencyConfig, setCurrency } = useBudgetStore();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return CURRENCIES;
    return CURRENCIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.symbol.includes(q)
    );
  }, [search]);

  const handleSelect = (config: CurrencyConfig) => {
    setCurrency(config);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-500" />
            <h2 className="text-sm font-semibold text-gray-800">Choose Currency</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, code, or country…"
              autoFocus
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>
        </div>

        {/* Currency list */}
        <ul className="overflow-y-auto max-h-80 divide-y divide-gray-50">
          {filtered.length === 0 ? (
            <li className="py-10 text-center text-sm text-gray-400">No currencies found</li>
          ) : (
            filtered.map((c) => {
              const isSelected = c.code === currencyConfig.code;
              return (
                <li key={c.code}>
                  <button
                    onClick={() => handleSelect(c)}
                    className={`w-full flex items-center justify-between px-5 py-3 text-left transition-colors ${
                      isSelected ? 'bg-indigo-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl leading-none">{c.flag}</span>
                      <div>
                        <p className={`text-sm font-medium ${isSelected ? 'text-indigo-700' : 'text-gray-800'}`}>
                          {c.name}
                        </p>
                        <p className="text-xs text-gray-400">{c.country} · {c.code}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      <span className={`text-sm font-semibold ${isSelected ? 'text-indigo-600' : 'text-gray-500'}`}>
                        {c.symbol}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
                    </div>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        {/* Footer */}
        <div className="px-5 py-3 bg-gray-50 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">
            Currently: <span className="font-medium text-gray-600">{currencyConfig.flag} {currencyConfig.name} ({currencyConfig.code})</span>
          </p>
        </div>
      </div>
    </div>
  );
}
