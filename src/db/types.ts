export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  color: string;
  type: TransactionType;
}

export interface Transaction {
  id: string;
  date: string;       // YYYY-MM-DD stored as local date string
  amount: number;     // stored in cents to avoid floating-point errors
  type: TransactionType;
  categoryId: string;
  description: string;
  createdAt: string;  // ISO timestamp for sort ordering
}
