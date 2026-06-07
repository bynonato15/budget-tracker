import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { transactionSchema, type TransactionFormData } from './transactionSchema';
import { useBudgetStore } from '../../../db/store';
import { toCents, fromCents } from '../transform/formatters';
import { todayISO } from '../../../shared/utils/dates';
import type { Transaction } from '../../../db/types';

interface Props {
  onClose: () => void;
  editTransaction?: Transaction;
}

export default function TransactionForm({ onClose, editTransaction }: Props) {
  const { addTransaction, updateTransaction, categories } = useBudgetStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: editTransaction
      ? {
          date: editTransaction.date,
          amount: fromCents(editTransaction.amount),
          type: editTransaction.type,
          categoryId: editTransaction.categoryId,
          description: editTransaction.description,
        }
      : { date: todayISO(), type: 'expense', amount: '', categoryId: '', description: '' },
  });

  const selectedType = watch('type');
  const filteredCategories = categories.filter((c) => c.type === selectedType);

  const onSubmit = (data: TransactionFormData) => {
    const payload = {
      date: data.date,
      amount: toCents(data.amount),
      type: data.type,
      categoryId: data.categoryId,
      description: data.description,
    };
    if (editTransaction) {
      updateTransaction(editTransaction.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  const inputClass =
    'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';
  const errorClass = 'text-red-500 text-xs mt-1';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Income / Expense toggle */}
      <div className="flex rounded-lg overflow-hidden border border-gray-200">
        {(['expense', 'income'] as const).map((type) => (
          <label
            key={type}
            className={`flex-1 text-center py-2.5 cursor-pointer text-sm font-medium transition-colors capitalize ${
              selectedType === type
                ? type === 'expense'
                  ? 'bg-red-500 text-white'
                  : 'bg-green-500 text-white'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            <input type="radio" value={type} {...register('type')} className="sr-only" />
            {type}
          </label>
        ))}
      </div>

      {/* Amount */}
      <div>
        <label className={labelClass}>Amount</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
          <input
            {...register('amount')}
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            className={`${inputClass} pl-7`}
          />
        </div>
        {errors.amount && <p className={errorClass}>{errors.amount.message}</p>}
      </div>

      {/* Date */}
      <div>
        <label className={labelClass}>Date</label>
        <input {...register('date')} type="date" className={inputClass} />
        {errors.date && <p className={errorClass}>{errors.date.message}</p>}
      </div>

      {/* Category */}
      <div>
        <label className={labelClass}>Category</label>
        <select {...register('categoryId')} className={`${inputClass} bg-white`}>
          <option value="">Select a category…</option>
          {filteredCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.categoryId && <p className={errorClass}>{errors.categoryId.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Description</label>
        <input
          {...register('description')}
          type="text"
          placeholder="What was this for?"
          className={inputClass}
        />
        {errors.description && <p className={errorClass}>{errors.description.message}</p>}
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          {editTransaction ? 'Update' : 'Add'} Transaction
        </button>
      </div>
    </form>
  );
}
