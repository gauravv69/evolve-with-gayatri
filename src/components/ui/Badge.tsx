import { cn } from '@/lib/utils/cn';
import type { BookingStatus, PaymentStatus } from '@/types';

const tones: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-emerald-100 text-emerald-800',
  successful: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-sky-100 text-sky-800',
  rejected: 'bg-red-100 text-red-800',
  failed: 'bg-red-100 text-red-800',
  cancelled: 'bg-stone-200 text-stone-700',
  refunded: 'bg-violet-100 text-violet-800',
};

export const statusDot: Record<string, string> = {
  pending: 'bg-amber-500', approved: 'bg-emerald-500', completed: 'bg-sky-500', rejected: 'bg-red-500', cancelled: 'bg-stone-400',
};

export function StatusBadge({ status }: { status: BookingStatus | PaymentStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize', tones[status])}>{status}</span>
  );
}
