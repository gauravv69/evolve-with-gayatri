import { db } from './mockDb';
import { delay, uid } from '@/lib/utils/store';
import type { Service } from '@/types';

export type ServiceInput = Omit<Service, 'id' | 'builtIn'>;

export const serviceService = {
  async list(): Promise<Service[]> {
    return db.services.get();
  },
  async create(input: ServiceInput): Promise<Service> {
    await delay();
    const created: Service = { ...input, id: uid('svc') };
    db.services.set((p) => [...p, created]);
    return created;
  },
  async update(id: string, patch: Partial<ServiceInput>): Promise<void> {
    await delay(150);
    db.services.set((p) => p.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  },
  async remove(id: string): Promise<void> {
    await delay(150);
    db.services.set((p) => p.filter((s) => s.id !== id));
  },
};
