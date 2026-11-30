import type { Booking, Customer } from '@/types';

/** Customers are derived from bookings (grouped by email). With Supabase this becomes its own table. */
export function deriveCustomers(bookings: Booking[]): Array<Customer & { bookings: Booking[] }> {
  const map = new Map<string, Customer & { bookings: Booking[] }>();
  [...bookings]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .forEach((b) => {
      const key = b.email.toLowerCase();
      const existing = map.get(key);
      if (existing) existing.bookings.push(b);
      else map.set(key, { id: `cus_${map.size + 1}`, name: b.customerName, email: b.email, phone: b.phone, bookings: [b] });
    });
  return [...map.values()];
}
