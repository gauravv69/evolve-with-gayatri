import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { usePayments, useBookings } from '@/hooks/useData';
import { useToast } from '@/hooks/useToast';
import { paymentService } from '@/services/paymentService';
import { StatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate, formatINR } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import type { PaymentStatus } from '@/types';
import { PageHeader, StatCard, TableWrap, td, th } from '../shared';

const statuses: Array<'all' | PaymentStatus> = ['all', 'pending', 'successful', 'failed', 'refunded'];

export default function PaymentsPage() {
  const payments = usePayments();
  const bookings = useBookings();
  const { notify } = useToast();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'all' | PaymentStatus>('all');

  const rows = useMemo(() => payments.filter((p) => (status === 'all' || p.status === status) && (!q.trim() || [p.transactionId, p.customerName].some((v) => v.toLowerCase().includes(q.trim().toLowerCase())))).sort((a, b) => b.date.localeCompare(a.date)), [payments, q, status]);
  const sum = (s: PaymentStatus) => payments.filter((p) => p.status === s).reduce((a, p) => a + p.amount, 0);
  const ref = (id: string) => bookings.find((b) => b.id === id)?.reference ?? id;

  return (
    <>
      <PageHeader title="Payments" text="Sample transactions. No real payments are processed yet." />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Received" value={formatINR(sum('successful'))} />
        <StatCard label="Pending" value={formatINR(sum('pending'))} />
        <StatCard label="Refunded" value={formatINR(sum('refunded'))} />
        <StatCard label="Failed" value={formatINR(sum('failed'))} />
      </div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-80">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" aria-label="Search payments" placeholder="Search customer or transaction ID" value={q} onChange={(e) => setQ(e.target.value)} className="field-input !pl-11" />
        </div>
        <div role="group" aria-label="Filter by status" className="flex gap-2 overflow-x-auto pb-1">
          {statuses.map((s) => <button key={s} aria-pressed={status === s} onClick={() => setStatus(s)} className={cn('shrink-0 rounded-full border px-4 py-2 text-sm capitalize', status === s ? 'border-burgundy bg-burgundy text-ivory' : 'border-burgundy/20 bg-white')}>{s}</button>)}
        </div>
      </div>
      {rows.length === 0 ? <div className="card"><EmptyState title="No payments found" text="Try a different search or status." /></div> : (
        <TableWrap>
          <thead><tr>{['Transaction ID', 'Customer', 'Booking', 'Amount', 'Method', 'Date', 'Status'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-burgundy/10">
            {rows.map((p) => (
              <tr key={p.id} className="hover:bg-cream/30">
                <td className={`${td} whitespace-nowrap font-mono text-xs`}>{p.transactionId}</td>
                <td className={`${td} font-medium`}>{p.customerName}</td>
                <td className={`${td} whitespace-nowrap text-xs`}>{ref(p.bookingId)}</td>
                <td className={td}>{formatINR(p.amount)}</td>
                <td className={`${td} whitespace-nowrap`}>{p.method}</td>
                <td className={`${td} whitespace-nowrap`}>{formatDate(p.date, 'd MMM yyyy')}</td>
                <td className={td}>
                  <label className="sr-only" htmlFor={`st-${p.id}`}>Payment status for {p.customerName}</label>
                  <select id={`st-${p.id}`} value={p.status} onChange={(e) => { void paymentService.setStatus(p.id, e.target.value as PaymentStatus); notify('Payment status updated'); }} className="rounded-full border border-burgundy/20 bg-white px-2 py-1 text-xs capitalize">
                    {statuses.filter((s) => s !== 'all').map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <span className="ml-2 hidden sm:inline"><StatusBadge status={p.status} /></span>
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
    </>
  );
}
