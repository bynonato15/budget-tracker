import { format } from 'date-fns';
import { parseLocalDate } from '../../../shared/utils/dates';

// Pure formatter — takes explicit currency params so it remains side-effect free.
// Components should use useCurrency() hook to get a pre-bound version.
export const formatCurrency = (cents: number, currencyCode: string, locale: string): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: currencyCode }).format(cents / 100);

export const formatDate = (isoDate: string): string =>
  format(parseLocalDate(isoDate), 'MMM d, yyyy');

export const formatShortDate = (isoDate: string): string =>
  format(parseLocalDate(isoDate), 'MMM d');

// User types "50.50" → stored as 5050 cents
export const toCents = (amount: string | number): number =>
  Math.round(parseFloat(String(amount)) * 100);

// 5050 cents → "50.50" for form default values
export const fromCents = (cents: number): string =>
  (cents / 100).toFixed(2);

export const formatPercentage = (value: number, total: number): string =>
  total === 0 ? '0%' : `${Math.round((value / total) * 100)}%`;
