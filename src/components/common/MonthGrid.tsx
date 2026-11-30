import { useMemo, type ReactNode } from 'react';
import { addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameMonth, startOfMonth, startOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  month: Date;
  onMonthChange: (d: Date) => void;
  renderDay: (day: Date, inMonth: boolean) => ReactNode;
  minMonth?: Date;
  label: string;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Presentational month grid shared by the booking calendar and the admin calendar. */
export function MonthGrid({ month, onMonthChange, renderDay, minMonth, label }: Props) {
  const days = useMemo(
    () => eachDayOfInterval({ start: startOfWeek(startOfMonth(month)), end: endOfWeek(endOfMonth(month)) }),
    [month],
  );
  const canGoBack = !minMonth || startOfMonth(month) > startOfMonth(minMonth);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <button type="button" onClick={() => onMonthChange(addMonths(month, -1))} disabled={!canGoBack} aria-label={`Previous month`} className="rounded-full p-2 text-burgundy hover:bg-burgundy/5 disabled:opacity-30"><ChevronLeft size={20} /></button>
        <h3 className="font-display text-lg" aria-live="polite">{format(month, 'MMMM yyyy')}</h3>
        <button type="button" onClick={() => onMonthChange(addMonths(month, 1))} aria-label="Next month" className="rounded-full p-2 text-burgundy hover:bg-burgundy/5"><ChevronRight size={20} /></button>
      </div>
      <div role="grid" aria-label={label} className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((d) => <div key={d} role="columnheader" className="py-1 text-center text-xs text-muted">{d}</div>)}
        {days.map((d) => (
          <div key={d.toISOString()} role="gridcell" className="aspect-square min-h-0">{renderDay(d, isSameMonth(d, month))}</div>
        ))}
      </div>
    </div>
  );
}
