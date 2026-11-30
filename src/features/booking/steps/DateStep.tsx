import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isBefore, startOfDay, startOfMonth } from 'date-fns';
import { MonthGrid } from '@/components/common/MonthGrid';
import { useAvailability, useBookings } from '@/hooks/useData';
import { computeSlots } from '@/services/availabilityService';
import { toISODate } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import type { SessionType } from '@/types';

export function DateStep({ value, sessionType, onSelect }: { value: string | null; sessionType: SessionType; onSelect: (iso: string) => void }) {
  const { t } = useTranslation();
  const availability = useAvailability();
  const bookings = useBookings();
  const today = useMemo(() => startOfDay(new Date()), []);
  const [month, setMonth] = useState(() => startOfMonth(today));

  const openDates = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < 42; i++) {
      const d = new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay() + i);
      if (!isBefore(d, today) && computeSlots(toISODate(d), sessionType, availability, bookings).some((s) => s.available)) set.add(toISODate(d));
    }
    return set;
  }, [month, sessionType, availability, bookings, today]);

  const prefix = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
  const monthHasOpen = [...openDates].some((iso) => iso.startsWith(prefix));

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-burgundy/10 bg-white p-4 shadow-soft sm:p-6">
      <MonthGrid month={month} onMonthChange={setMonth} minMonth={today} label={t('booking.date.title')}
        renderDay={(d, inMonth) => {
          const iso = toISODate(d);
          const enabled = inMonth && openDates.has(iso);
          const selected = value === iso;
          return (
            <button type="button" disabled={!enabled} onClick={() => onSelect(iso)} aria-pressed={selected} aria-label={d.toDateString()}
              className={cn('flex h-full w-full items-center justify-center rounded-full text-sm transition', !inMonth && 'invisible', enabled && !selected && 'text-ink hover:bg-rose-soft', selected && 'bg-burgundy text-ivory shadow-soft', !enabled && inMonth && 'cursor-not-allowed text-muted/40 line-through decoration-muted/30')}>
              {d.getDate()}
            </button>
          );
        }} />
      {!monthHasOpen && <p className="mt-4 text-center text-sm text-muted">{t('booking.date.noDates')}</p>}
    </div>
  );
}
