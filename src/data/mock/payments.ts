import type { Booking, Payment, PaymentMethod, PaymentStatus } from '@/types';

const methods: PaymentMethod[] = ['UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Card', 'Net Banking'];

export function buildMockPayments(bookings: Booking[]): Payment[] {
  const out: Payment[] = [];
  bookings.forEach((b, i) => {
    let status: PaymentStatus | null = null;
    if (b.status === 'completed') status = 'successful';
    else if (b.status === 'approved') status = i % 2 === 0 ? 'successful' : 'pending';
    else if (b.status === 'cancelled') status = 'refunded';
    else if (b.status === 'rejected') status = i % 2 === 0 ? 'failed' : null;
    if (!status) return;
    out.push({
      id: `pay_${i + 1}`,
      transactionId: `TXN${982340000 + i * 7919}`,
      bookingId: b.id,
      customerName: b.customerName,
      amount: b.amount,
      method: methods[i % methods.length],
      date: b.date,
      status,
    });
  });
  return out;
}
