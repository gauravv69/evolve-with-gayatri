import { useMemo } from 'react';
import { useStore } from '@/lib/utils/store';
import { db } from '@/services/mockDb';
import { deriveCustomers } from '@/services/customerService';

export const useServices = () => useStore(db.services);
export const useBookings = () => useStore(db.bookings);
export const usePayments = () => useStore(db.payments);
export const useAvailability = () => useStore(db.availability);

export function useCustomers() {
  const bookings = useBookings();
  return useMemo(() => deriveCustomers(bookings), [bookings]);
}
