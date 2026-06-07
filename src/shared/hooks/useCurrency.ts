import { useCallback } from 'react';
import { useBudgetStore } from '../../db/store';
import { formatCurrency } from '../../features/transactions/transform/formatters';

// Returns a pre-bound format() so components never need to pass currency params manually.
export function useCurrency() {
  const config = useBudgetStore((s) => s.currencyConfig);

  const format = useCallback(
    (cents: number) => formatCurrency(cents, config.code, config.locale),
    [config.code, config.locale]
  );

  return {
    format,           // format(cents) → "₱1,234.56"
    symbol: config.symbol,
    config,
  };
}
