import { z } from 'zod';

export const transactionSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date'),
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((v) => !isNaN(parseFloat(v)) && parseFloat(v) > 0, 'Must be a positive number'),
  type: z.enum(['income', 'expense']),
  categoryId: z.string().min(1, 'Select a category'),
  description: z.string().min(1, 'Description is required').max(100, 'Max 100 characters'),
});

export type TransactionFormData = z.infer<typeof transactionSchema>;
