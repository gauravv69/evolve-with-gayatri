import { useEffect, useMemo, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { SelectField, TextField } from '@/components/ui/Field';
import { useAvailability, useBookings } from '@/hooks/useData';
import { useToast } from '@/hooks/useToast';
import { bookingService } from '@/services/bookingService';
import { computeSlots } from '@/services/availabilityService';
import { formatTime, toISODate } from '@/lib/utils/format';
import type { Booking } from '@/types';

export function RescheduleModal({ booking, onClose }: { booking: Booking | null; onClose: () => void }) {
  const availability = useAvailability();
  const bookings = useBookings();
  const { notify } = useToast();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => { if (booking) { setDate(booking.date); setTime(booking.time); } }, [booking]);

  const slots = useMemo(() => {
    if (!booking || !date) return [];
    // exclude this booking itself so its own time stays selectable
    return computeSlots(date, booking.sessionType, availability, bookings.filter((b) => b.id !== booking.id)).filter((s) => s.available);
  }, [booking, date, availability, bookings]);

  const valid = !!date && slots.some((s) => s.time === time);

  const save = async () => {
    if (!booking || !valid) return;
    await bookingService.reschedule(booking.id, date, time);
    notify('Appointment rescheduled');
    onClose();
  };

  return (
    <Modal open={!!booking} onClose={onClose} title="Reschedule appointment" size="sm"
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button onClick={save} disabled={!valid}>Save new time</Button></>}>
      {booking && (
        <div className="space-y-4">
          <p className="text-sm text-muted">Moving the session for <strong className="text-ink">{booking.customerName}</strong>. Only open times are listed.</p>
          <TextField label="New date" type="date" min={toISODate(new Date())} value={date} onChange={(e) => { setDate(e.target.value); setTime(''); }} />
          {slots.length === 0 ? <p className="rounded-xl bg-cream p-3 text-sm text-muted">No open times on this date. Choose another date.</p> : (
            <SelectField label="New time" value={time} onChange={(e) => setTime(e.target.value)}>
              <option value="" disabled>Select a time</option>
              {slots.map((s) => <option key={s.time} value={s.time}>{formatTime(s.time)}</option>)}
            </SelectField>
          )}
        </div>
      )}
    </Modal>
  );
}
