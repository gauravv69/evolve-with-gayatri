import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { SelectField } from '@/components/ui/Field';
import { useCustomers } from '@/hooks/useData';
import { formatDate, formatINR, formatTime } from '@/lib/utils/format';
import { PageHeader, TableWrap, td, th, useServiceName } from '../shared';

type Filter = 'all' | 'repeat' | 'new' | 'upcoming';

export default function CustomersPage() {
  const customers = useCustomers();
  const serviceName = useServiceName();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  const rows = useMemo(() => customers.map((c) => {
    const sorted = [...c.bookings].sort((a, b) => b.date.localeCompare(a.date));
    const past = sorted.find((b) => b.date <= today && ['completed', 'approved'].includes(b.status));
    return { ...c, total: c.bookings.length, last: past?.date ?? null, hasUpcoming: c.bookings.some((b) => b.date >= today && ['pending', 'approved'].includes(b.status)) };
  }).filter((c) => {
    const needle = q.trim().toLowerCase();
    const match = !needle || [c.name, c.email, c.phone].some((v) => v.toLowerCase().includes(needle));
    const f = filter === 'all' || (filter === 'repeat' && c.total > 1) || (filter === 'new' && c.total === 1) || (filter === 'upcoming' && c.hasUpcoming);
    return match && f;
  }), [customers, q, filter, today]);

  const open = customers.find((c) => c.id === openId) ?? null;

  return (
    <>
      <PageHeader title="Customers" text="Everyone who has requested a session." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" aria-label="Search customers" placeholder="Search by name, email or phone" value={q} onChange={(e) => setQ(e.target.value)} className="field-input !pl-11" />
        </div>
        <SelectField label="" aria-label="Filter customers" value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className="[&>label]:hidden">
          <option value="all">All customers</option><option value="repeat">Repeat customers</option><option value="new">First-time</option><option value="upcoming">With upcoming session</option>
        </SelectField>
      </div>
      {rows.length === 0 ? <div className="card"><EmptyState title="No customers match" text="Clear the search or change the filter." action={<Button variant="secondary" onClick={() => { setQ(''); setFilter('all'); }}>Clear filters</Button>} /></div> : (
        <TableWrap>
          <thead><tr>{['Customer', 'Email', 'Phone', 'Bookings', 'Last appointment', ''].map((h, i) => <th key={i} className={th}>{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-burgundy/10">
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-cream/30">
                <td className={`${td} font-medium`}>{c.name}</td>
                <td className={`${td} break-all`}>{c.email}</td>
                <td className={`${td} whitespace-nowrap`}>{c.phone}</td>
                <td className={td}>{c.total}</td>
                <td className={`${td} whitespace-nowrap`}>{c.last ? formatDate(c.last, 'd MMM yyyy') : 'None yet'}</td>
                <td className={`${td} text-right`}><Button size="sm" variant="secondary" onClick={() => setOpenId(c.id)}>History</Button></td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      <Modal open={!!open} onClose={() => setOpenId(null)} title={open ? open.name : ''} size="md" footer={<Button variant="secondary" onClick={() => setOpenId(null)}>Close</Button>}>
        {open && (
          <>
            <p className="break-all text-sm text-muted">{open.email} · {open.phone}</p>
            <h3 className="mt-5 font-sans text-sm font-medium text-muted">Customer history</h3>
            <ul className="mt-2 divide-y divide-burgundy/10">
              {[...open.bookings].sort((a, b) => b.date.localeCompare(a.date)).map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <div><p className="font-medium">{serviceName(b.serviceId)}</p><p className="text-muted">{formatDate(b.date, 'd MMM yyyy')}, {formatTime(b.time)} · {formatINR(b.amount)}</p></div>
                  <StatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>
    </>
  );
}
