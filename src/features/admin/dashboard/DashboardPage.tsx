import { useMemo } from 'react';
import { addMonths, addWeeks, format, isSameMonth, parseISO, startOfDay, startOfMonth, startOfWeek, isWithinInterval, addDays } from 'date-fns';
import { Check, X } from 'lucide-react';
import { useBookings, usePayments } from '@/hooks/useData';
import { useToast } from '@/hooks/useToast';
import { bookingService } from '@/services/bookingService';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate, formatINR, formatTime, toISODate } from '@/lib/utils/format';
import { PageHeader, StatCard, useServiceName } from '../shared';
import { AreaChart, BarChart } from './Charts';

export default function DashboardPage() {
  const bookings = useBookings();
  const payments = usePayments();
  const serviceName = useServiceName();
  const { notify } = useToast();

  const stats = useMemo(() => {
    const count = (s: string) => bookings.filter((b) => b.status === s).length;
    return { total: bookings.length, pending: count('pending'), approved: count('approved'), completed: count('completed'), revenue: payments.filter((p) => p.status === 'successful').reduce((a, p) => a + p.amount, 0) };
  }, [bookings, payments]);

  const weekly = useMemo(() => {
    const start = startOfWeek(addWeeks(new Date(), -7));
    return Array.from({ length: 8 }, (_, i) => {
      const from = addWeeks(start, i);
      const to = addDays(from, 6);
      return { label: format(from, 'd MMM'), value: bookings.filter((b) => isWithinInterval(parseISO(b.date), { start: from, end: to })).length };
    });
  }, [bookings]);

  const monthly = useMemo(() => Array.from({ length: 6 }, (_, i) => {
    const m = startOfMonth(addMonths(new Date(), i - 5));
    return { label: format(m, 'MMM'), value: payments.filter((p) => p.status === 'successful' && isSameMonth(parseISO(p.date), m)).reduce((a, p) => a + p.amount, 0) };
  }), [payments]);

  const today = toISODate(startOfDay(new Date()));
  const upcoming = bookings.filter((b) => b.status === 'approved' && b.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);
  const recent = bookings.filter((b) => b.status === 'pending').sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  const act = async (id: string, status: 'approved' | 'rejected') => {
    await bookingService.setStatus(id, status);
    notify(status === 'approved' ? 'Request approved' : 'Request rejected');
  };

  return (
    <>
      <PageHeader title="Dashboard" text="A quick look at your bookings and income." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Total bookings" value={stats.total} />
        <StatCard label="Pending requests" value={stats.pending} hint="Waiting for your decision" />
        <StatCard label="Approved" value={stats.approved} />
        <StatCard label="Completed sessions" value={stats.completed} />
        <div className="col-span-2 lg:col-span-1"><StatCard label="Total revenue" value={formatINR(stats.revenue)} hint="Successful payments" /></div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-6"><h2 className="mb-4 text-xl">Booking activity</h2><p className="mb-2 text-xs text-muted">Sessions per week, last 8 weeks</p><BarChart data={weekly} title="Bookings per week" /></section>
        <section className="card p-6"><h2 className="mb-4 text-xl">Revenue</h2><p className="mb-2 text-xs text-muted">Successful payments per month</p><AreaChart data={monthly} title="Revenue per month" /></section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="text-xl">Upcoming appointments</h2>
          {upcoming.length === 0 ? <EmptyState title="Nothing scheduled" text="Approved sessions will show up here." /> : (
            <ul className="mt-4 divide-y divide-burgundy/10">
              {upcoming.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0"><p className="truncate font-medium">{b.customerName}</p><p className="truncate text-sm text-muted">{serviceName(b.serviceId)}</p></div>
                  <div className="shrink-0 text-right text-sm"><p>{formatDate(b.date, 'd MMM')}</p><p className="text-muted">{formatTime(b.time)}</p></div>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card p-6">
          <h2 className="text-xl">Recent booking requests</h2>
          {recent.length === 0 ? <EmptyState title="No pending requests" text="New requests from the website will appear here." /> : (
            <ul className="mt-4 divide-y divide-burgundy/10">
              {recent.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0"><p className="truncate font-medium">{b.customerName}</p><p className="text-sm text-muted">{formatDate(b.date, 'd MMM')}, {formatTime(b.time)} <StatusBadge status={b.status} /></p></div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => act(b.id, 'approved')} aria-label={`Approve ${b.customerName}`}><Check size={15} />Approve</Button>
                    <Button size="sm" variant="secondary" onClick={() => act(b.id, 'rejected')} aria-label={`Reject ${b.customerName}`}><X size={15} />Reject</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
