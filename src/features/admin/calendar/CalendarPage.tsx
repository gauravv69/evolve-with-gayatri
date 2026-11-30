import { useMemo, useState } from 'react';
import { format, isToday, parseISO, startOfMonth } from 'date-fns';
import { MonthGrid } from '@/components/common/MonthGrid';
import { StatusBadge, statusDot } from '@/components/ui/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { useAvailability, useBookings } from '@/hooks/useData';
import { computeSlots } from '@/services/availabilityService';
import { formatINR, formatTime, toISODate } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import { PageHeader, useServiceName } from '../shared';

export default function CalendarPage() {
  const bookings = useBookings();
  const availability = useAvailability();
  const serviceName = useServiceName();
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [selected, setSelected] = useState(() => toISODate(new Date()));

  const byDate = useMemo(() => {
    const map = new Map<string, typeof bookings>();
    bookings.forEach((b) => map.set(b.date, [...(map.get(b.date) ?? []), b]));
    return map;
  }, [bookings]);

  const dayBookings = (byDate.get(selected) ?? []).slice().sort((a, b) => a.time.localeCompare(b.time));
  const blocked = availability.blocked.find((b) => b.date === selected);
  const slots = useMemo(() => {
    const online = computeSlots(selected, 'online', availability, bookings);
    const offline = computeSlots(selected, 'offline', availability, bookings);
    const times = [...new Set([...online, ...offline].map((s) => s.time))].sort();
    return times.map((time) => ({ time, free: [...online, ...offline].some((s) => s.time === time && s.available) }));
  }, [selected, availability, bookings]);

  return (
    <>
      <PageHeader title="Calendar" text="See what is booked and what is still open." />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-4 sm:p-6">
          <MonthGrid month={month} onMonthChange={setMonth} label="Appointments calendar"
            renderDay={(d, inMonth) => {
              const iso = toISODate(d);
              const list = byDate.get(iso) ?? [];
              const statuses = [...new Set(list.map((b) => b.status))].slice(0, 4);
              const isBlocked = availability.blocked.some((b) => b.date === iso);
              return (
                <button type="button" onClick={() => setSelected(iso)} aria-pressed={selected === iso} aria-label={`${format(d, 'd MMMM')}, ${list.length} appointments`}
                  className={cn('flex h-full w-full flex-col items-center justify-center gap-1 rounded-xl text-sm transition', !inMonth && 'text-muted/40', selected === iso ? 'bg-burgundy text-ivory' : 'hover:bg-rose-soft/60', isToday(d) && selected !== iso && 'ring-1 ring-burgundy', isBlocked && selected !== iso && 'bg-stone-100')}>
                  <span>{d.getDate()}</span>
                  <span className="flex h-1.5 gap-0.5">{statuses.map((s) => <span key={s} className={cn('h-1.5 w-1.5 rounded-full', statusDot[s], selected === iso && 'ring-1 ring-ivory')} />)}</span>
                </button>
              );
            }} />
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted" aria-label="Legend">
            {Object.entries(statusDot).map(([k, v]) => <li key={k} className="flex items-center gap-1.5 capitalize"><span className={cn('h-2 w-2 rounded-full', v)} />{k}</li>)}
            <li className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-stone-300" />Blocked date</li>
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="text-xl">{format(parseISO(selected), 'EEEE, d MMMM')}</h2>
          {blocked && <p className="mt-2 rounded-xl bg-stone-100 p-3 text-sm text-muted">Blocked: {blocked.reason || 'No reason added'}</p>}
          <h3 className="mt-5 font-sans text-sm font-medium text-muted">Appointments</h3>
          {dayBookings.length === 0 ? <EmptyState title="No appointments" text="Nothing is booked on this date." /> : (
            <ul className="mt-2 divide-y divide-burgundy/10">
              {dayBookings.map((b) => (
                <li key={b.id} className="py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0"><p className="font-medium">{formatTime(b.time)} · {b.customerName}</p><p className="truncate text-sm text-muted">{serviceName(b.serviceId)} · {b.sessionType} · {formatINR(b.amount)}</p></div>
                    <StatusBadge status={b.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mt-5 font-sans text-sm font-medium text-muted">Time slots</h3>
          {slots.length === 0 ? <p className="mt-2 text-sm text-muted">No working hours on this date.</p> : (
            <ul className="mt-2 grid grid-cols-3 gap-2">
              {slots.map((s) => <li key={s.time} className={cn('rounded-xl px-2 py-2 text-center text-xs', s.free ? 'bg-emerald-50 text-emerald-800' : 'bg-cream text-muted line-through')}>{formatTime(s.time)}<span className="sr-only">{s.free ? ' open' : ' booked'}</span></li>)}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
