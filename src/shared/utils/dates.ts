import { format } from 'date-fns';

// Parse YYYY-MM-DD as a local date (avoids UTC midnight timezone-shift bugs)
export const parseLocalDate = (isoDate: string): Date => {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const todayISO = (): string => format(new Date(), 'yyyy-MM-dd');
