import { db } from './mockDb';
import type { Payment, PaymentStatus } from '@/types';

export const paymentService = {
  async list(): Promise<Payment[]> {
    return db.payments.get();
  },
  async setStatus(id: string, status: PaymentStatus): Promise<void> {
    db.payments.set((p) => p.map((x) => (x.id === id ? { ...x, status } : x)));
  },
};
