import { createStore } from '@/lib/utils/store';
import { mockServices } from '@/data/mock/services';
import { mockAvailability } from '@/data/mock/availability';
import { buildMockBookings } from '@/data/mock/bookings';
import { buildMockPayments } from '@/data/mock/payments';
import type { Availability, Booking, Payment, Service } from '@/types';

/**
 * In-memory "database". Only the service files in this folder import it.
 * UI code talks to the services, never to these stores directly.
 */
const bookings = buildMockBookings();

export const db = {
  services: createStore<Service[]>(mockServices),
  bookings: createStore<Booking[]>(bookings),
  payments: createStore<Payment[]>(buildMockPayments(bookings)),
  availability: createStore<Availability>(mockAvailability),
};
