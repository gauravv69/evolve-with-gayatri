import { format, parseISO } from 'date-fns';

export const formatINR = (n: number): string =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const toISODate = (d: Date): string => format(d, 'yyyy-MM-dd');

export const formatDate = (iso: string, pattern = 'EEE, d MMM yyyy'): string => format(parseISO(iso), pattern);

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  return format(new Date(2000, 0, 1, h, m), 'hh:mm a');
}

export const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export const fromMinutes = (n: number): string =>
  `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
