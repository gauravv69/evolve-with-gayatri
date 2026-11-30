import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAvailability, useBookings } from '@/hooks/useData';
import { computeSlots } from '@/services/availabilityService';
import { formatDate, formatTime } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import type { SessionType } from '@/types';

export function TimeStep({ date, sessionType, value, onSelect }: { date: string | null; sessionType: SessionType; value: string | null; onSelect: (t: string) => void }) {
  const { t } = useTranslation();
  const availability = useAvailability();
  const bookings = useBookings();
  const slots = useMemo(() => (date ? computeSlots(date, sessionType, availability, bookings) : []), [date, sessionType, availability, bookings]);

  if (!date) return <p className="text-muted">{t('booking.time.pickDate')}</p>;
  return (
    <div>
      <p className="mb-4 text-muted">{t('booking.time.text', { date: formatDate(date) })}</p>
      {slots.length === 0 ? <p className="rounded-2xl bg-cream p-5 text-muted">{t('booking.time.none')}</p> : (
        <div role="radiogroup" aria-label={t('booking.time.title')} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {slots.map((s) => {
            const selected = value === s.time;
            return (
              <button key={s.time} type="button" role="radio" aria-checked={selected} disabled={!s.available} onClick={() => onSelect(s.time)}
                className={cn('rounded-2xl border px-4 py-4 text-center transition', selected ? 'border-burgundy bg-burgundy text-ivory shadow-soft' : s.available ? 'border-burgundy/20 bg-white hover:border-burgundy' : 'cursor-not-allowed border-transparent bg-cream/70 text-muted/60')}>
                <span className={cn('block font-medium', !s.available && 'line-through')}>{formatTime(s.time)}</span>
                {!s.available && <span className="mt-0.5 block text-xs">{t('booking.time.booked')}</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
