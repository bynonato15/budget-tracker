import type { Category } from './types';

export const defaultCategories: Category[] = [
  // Expense categories
  { id: 'food',          name: 'Food & Dining',    color: '#f97316', type: 'expense' },
  { id: 'transport',     name: 'Transportation',   color: '#3b82f6', type: 'expense' },
  { id: 'shopping',      name: 'Shopping',         color: '#a855f7', type: 'expense' },
  { id: 'bills',         name: 'Bills & Utilities',color: '#ef4444', type: 'expense' },
  { id: 'health',        name: 'Health',           color: '#10b981', type: 'expense' },
  { id: 'entertainment', name: 'Entertainment',    color: '#f59e0b', type: 'expense' },
  { id: 'education',     name: 'Education',        color: '#6366f1', type: 'expense' },
  { id: 'other-expense', name: 'Other',            color: '#6b7280', type: 'expense' },
  // Income categories
  { id: 'salary',        name: 'Salary',           color: '#10b981', type: 'income' },
  { id: 'freelance',     name: 'Freelance',        color: '#6366f1', type: 'income' },
  { id: 'investment',    name: 'Investment',       color: '#f59e0b', type: 'income' },
  { id: 'other-income',  name: 'Other Income',     color: '#6b7280', type: 'income' },
];
