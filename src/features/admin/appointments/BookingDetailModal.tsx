import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { formatDate, formatINR, formatTime } from '@/lib/utils/format';
import type { Booking } from '@/types';
import { useServiceName } from '../shared';

interface Props {
  booking: Booking | null;
  onClose: () => void;
  onApprove: (b: Booking) => void;
  onReject: (b: Booking) => void;
  onReschedule: (b: Booking) => void;
  onCancel: (b: Booking) => void;
  onComplete: (b: Booking) => void;
}

export function BookingDetailModal({ booking: b, onClose, onApprove, onReject, onReschedule, onCancel, onComplete }: Props) {
  const serviceName = useServiceName();
  const rows: Array<[string, string]> = b ? [
    ['Reference', b.reference], ['Service', serviceName(b.serviceId)], ['Session type', b.sessionType === 'online' ? 'Online' : 'Offline'],
    ['Date', formatDate(b.date)], ['Time', formatTime(b.time)], ['Duration', `${b.durationMin} min`], ['Amount', formatINR(b.amount)],
    ['Customer', b.customerName], ['Email', b.email], ['Mobile', b.phone], ['Preferred language', { en: 'English', mr: 'Marathi', hi: 'Hindi' }[b.language]],
  ] : [];
  return (
    <Modal open={!!b} onClose={onClose} title="Booking details" size="md"
      footer={b && <>
        {b.status === 'pending' && <><Button onClick={() => onApprove(b)}>Approve</Button><Button variant="secondary" onClick={() => onReject(b)}>Reject</Button></>}
        {(b.status === 'pending' || b.status === 'approved') && <Button variant="secondary" onClick={() => onReschedule(b)}>Reschedule</Button>}
        {b.status === 'approved' && <><Button variant="secondary" onClick={() => onComplete(b)}>Mark completed</Button><Button variant="ghost" onClick={() => onCancel(b)}>Cancel appointment</Button></>}
        <Button variant="ghost" onClick={onClose}>Close</Button>
      </>}>
      {b && (
        <>
          <div className="mb-4"><StatusBadge status={b.status} /></div>
          <dl className="divide-y divide-burgundy/10">
            {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5 text-sm"><dt className="text-muted">{k}</dt><dd className="break-words text-right font-medium">{v}</dd></div>)}
          </dl>
          {b.message && <div className="mt-4 rounded-xl bg-cream p-4 text-sm"><p className="mb-1 text-xs text-muted">Message from customer</p>{b.message}</div>}
        </>
      )}
    </Modal>
  );
}
