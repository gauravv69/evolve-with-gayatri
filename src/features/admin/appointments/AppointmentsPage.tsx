import { useMemo, useState } from 'react';
import { Check, CheckCheck, CalendarClock, Eye, X, Ban } from 'lucide-react';
import { useBookings } from '@/hooks/useData';
import { useToast } from '@/hooks/useToast';
import { bookingService } from '@/services/bookingService';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { ConfirmDialog } from '@/components/ui/Modal';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate, formatINR, formatTime } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import type { Booking, BookingStatus } from '@/types';
import { PageHeader, TableWrap, td, th, useServiceName } from '../shared';
import { BookingDetailModal } from './BookingDetailModal';
import { RescheduleModal } from './RescheduleModal';

type Filter = 'all' | BookingStatus;
const tabs: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' }, { id: 'pending', label: 'Pending' }, { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' }, { id: 'completed', label: 'Completed' }, { id: 'cancelled', label: 'Cancelled' },
];

type Pending = { kind: 'reject' | 'cancel' | 'complete'; booking: Booking } | null;

export default function AppointmentsPage() {
  const bookings = useBookings();
  const serviceName = useServiceName();
  const { notify } = useToast();
  const [filter, setFilter] = useState<Filter>('all');
  const [detail, setDetail] = useState<Booking | null>(null);
  const [resched, setResched] = useState<Booking | null>(null);
  const [confirm, setConfirm] = useState<Pending>(null);

  const rows = useMemo(
    () => bookings.filter((b) => filter === 'all' || b.status === filter).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)),
    [bookings, filter],
  );
  const count = (f: Filter) => (f === 'all' ? bookings.length : bookings.filter((b) => b.status === f).length);

  const setStatus = async (b: Booking, status: BookingStatus, message: string) => {
    await bookingService.setStatus(b.id, status);
    setDetail((d) => (d && d.id === b.id ? { ...d, status } : d));
    notify(message);
  };

  const confirmCopy = {
    reject: { title: 'Reject this request?', verb: 'Reject request', status: 'rejected' as const, msg: 'Rejected', danger: true },
    cancel: { title: 'Cancel this appointment?', verb: 'Cancel appointment', status: 'cancelled' as const, msg: 'Appointment cancelled', danger: true },
    complete: { title: 'Mark session as completed?', verb: 'Mark completed', status: 'completed' as const, msg: 'Session marked as completed', danger: false },
  };

  const actionsFor = (b: Booking) => (
    <div className="flex flex-wrap justify-end gap-1.5">
      <Button size="sm" variant="ghost" onClick={() => setDetail(b)} aria-label={`View details for ${b.customerName}`}><Eye size={15} />View</Button>
      {b.status === 'pending' && <>
        <Button size="sm" onClick={() => setStatus(b, 'approved', 'Request approved')}><Check size={15} />Approve</Button>
        <Button size="sm" variant="secondary" onClick={() => setConfirm({ kind: 'reject', booking: b })}><X size={15} />Reject</Button>
      </>}
      {(b.status === 'pending' || b.status === 'approved') && <Button size="sm" variant="ghost" onClick={() => setResched(b)}><CalendarClock size={15} />Reschedule</Button>}
      {b.status === 'approved' && <>
        <Button size="sm" variant="secondary" onClick={() => setConfirm({ kind: 'complete', booking: b })}><CheckCheck size={15} />Complete</Button>
        <Button size="sm" variant="ghost" onClick={() => setConfirm({ kind: 'cancel', booking: b })}><Ban size={15} />Cancel</Button>
      </>}
    </div>
  );

  return (
    <>
      <PageHeader title="Appointments" text="Review requests and manage every session." />
      <div role="tablist" aria-label="Filter appointments" className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button key={tab.id} role="tab" aria-selected={filter === tab.id} onClick={() => setFilter(tab.id)}
            className={cn('shrink-0 rounded-full border px-4 py-2 text-sm transition', filter === tab.id ? 'border-burgundy bg-burgundy text-ivory' : 'border-burgundy/20 bg-white hover:border-burgundy')}>
            {tab.label} <span className={cn('ml-1 text-xs', filter === tab.id ? 'text-ivory/80' : 'text-muted')}>{count(tab.id)}</span>
          </button>
        ))}
      </div>

      {rows.length === 0 ? <div className="card"><EmptyState title="No appointments here" text="Try another status tab." /></div> : (
        <TableWrap>
          <thead><tr>{['Customer', 'Service', 'Type', 'Date', 'Time', 'Amount', 'Status', 'Actions'].map((h) => <th key={h} className={cn(th, h === 'Actions' && 'text-right')}>{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-burgundy/10">
            {rows.map((b) => (
              <tr key={b.id} className="hover:bg-cream/30">
                <td className={td}><p className="font-medium">{b.customerName}</p><p className="text-xs text-muted">{b.reference}</p></td>
                <td className={cn(td, 'max-w-[12rem]')}>{serviceName(b.serviceId)}</td>
                <td className={cn(td, 'capitalize')}>{b.sessionType}</td>
                <td className={cn(td, 'whitespace-nowrap')}>{formatDate(b.date, 'd MMM yyyy')}</td>
                <td className={cn(td, 'whitespace-nowrap')}>{formatTime(b.time)}</td>
                <td className={td}>{formatINR(b.amount)}</td>
                <td className={td}><StatusBadge status={b.status} /></td>
                <td className={cn(td, 'min-w-[230px]')}>{actionsFor(b)}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}

      <BookingDetailModal booking={detail} onClose={() => setDetail(null)} onApprove={(b) => setStatus(b, 'approved', 'Request approved')} onReject={(b) => setConfirm({ kind: 'reject', booking: b })} onReschedule={(b) => { setDetail(null); setResched(b); }} onCancel={(b) => setConfirm({ kind: 'cancel', booking: b })} onComplete={(b) => setConfirm({ kind: 'complete', booking: b })} />
      <RescheduleModal booking={resched} onClose={() => setResched(null)} />
      <ConfirmDialog open={!!confirm} onClose={() => setConfirm(null)}
        title={confirm ? confirmCopy[confirm.kind].title : ''}
        message={confirm ? `${confirm.booking.customerName}, ${formatDate(confirm.booking.date, 'd MMM')} at ${formatTime(confirm.booking.time)}.${confirm.kind === 'cancel' ? ' A successful payment will be marked as refunded.' : ''}` : ''}
        confirmLabel={confirm ? confirmCopy[confirm.kind].verb : ''} danger={confirm ? confirmCopy[confirm.kind].danger : false}
        onConfirm={() => { if (confirm) { const c = confirmCopy[confirm.kind]; void setStatus(confirm.booking, c.status, c.msg); } }} />
    </>
  );
}
