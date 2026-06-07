import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Transaction, Category } from './types';
import { defaultCategories } from './seeds';
import { DEFAULT_CURRENCY, type CurrencyConfig } from '../shared/utils/currencies';

interface BudgetStore {
  transactions: Transaction[];
  categories: Category[];
  currencyConfig: CurrencyConfig;

  addTransaction: (t: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (id: string, updates: Partial<Omit<Transaction, 'id' | 'createdAt'>>) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (c: Omit<Category, 'id'>) => void;
  deleteCategory: (id: string) => void;
  setCurrency: (config: CurrencyConfig) => void;
}

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set) => ({
      transactions: [],
      categories: defaultCategories,
      currencyConfig: DEFAULT_CURRENCY,

      addTransaction: (t) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            { ...t, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
          ],
        })),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      addCategory: (c) =>
        set((state) => ({
          categories: [...state.categories, { ...c, id: crypto.randomUUID() }],
        })),

      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        })),

      setCurrency: (config) => set({ currencyConfig: config }),
    }),
    { name: 'budget-tracker-v1' }
  )
);
