import { format } from 'date-fns';
import { db } from './mockDb';
import { delay, uid } from '@/lib/utils/store';
import type { Booking, BookingStatus, NewBookingInput } from '@/types';

const makeReference = (): string => `GC-${format(new Date(), 'yyMMdd')}-${Math.floor(1000 + Math.random() * 9000)}`;

function syncPayment(booking: Booking, status: BookingStatus): void {
  db.payments.set((payments) => {
    const existing = payments.find((p) => p.bookingId === booking.id);
    if (status === 'approved' && !existing) {
      return [
        ...payments,
        { id: uid('pay'), transactionId: `TXN${Math.floor(100000000 + Math.random() * 900000000)}`, bookingId: booking.id, customerName: booking.customerName, amount: booking.amount, method: 'UPI', date: booking.date, status: 'pending' },
      ];
    }
    if (status === 'completed' && existing) return payments.map((p) => (p.id === existing.id ? { ...p, status: 'successful' } : p));
    if (status === 'cancelled' && existing?.status === 'successful') return payments.map((p) => (p.id === existing.id ? { ...p, status: 'refunded' } : p));
    return payments;
  });
}

export const bookingService = {
  async list(): Promise<Booking[]> {
    return db.bookings.get();
  },

  /** Creates a booking request that awaits approval. No payment is taken at this stage. */
  async create(input: NewBookingInput): Promise<Booking> {
    await delay(700);
    const service = db.services.get().find((s) => s.id === input.serviceId);
    if (!service) throw new Error('Service not found');
    const clash = db.bookings.get().some((b) => b.date === input.date && b.time === input.time && ['pending', 'approved'].includes(b.status));
    if (clash) throw new Error('slot-taken');
    const booking: Booking = {
      ...input,
      id: uid('bk'),
      reference: makeReference(),
      durationMin: service.durationMin,
      amount: service.price,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    db.bookings.set((p) => [booking, ...p]);
    return booking;
  },

  async setStatus(id: string, status: BookingStatus): Promise<void> {
    const booking = db.bookings.get().find((b) => b.id === id);
    if (!booking) return;
    db.bookings.set((p) => p.map((b) => (b.id === id ? { ...b, status } : b)));
    syncPayment(booking, status);
  },

  async reschedule(id: string, date: string, time: string): Promise<void> {
    db.bookings.set((p) => p.map((b) => (b.id === id ? { ...b, date, time } : b)));
  },
};
