import { parseISO } from 'date-fns';
import { db } from './mockDb';
import { fromMinutes, toMinutes } from '@/lib/utils/format';
import { uid } from '@/lib/utils/store';
import type { Availability, Booking, SessionType, Slot } from '@/types';

const ACTIVE: Booking['status'][] = ['pending', 'approved', 'completed'];

/** Pure function so it can be reused by the booking UI, the admin calendar and, later, a server. */
export function computeSlots(
  date: string,
  sessionType: SessionType,
  availability: Availability,
  bookings: Booking[],
  now: Date = new Date(),
): Slot[] {
  if (availability.blocked.some((b) => b.date === date)) return [];
  if (!availability[sessionType]) return [];

  const custom = availability.custom.filter((c) => c.date === date && c[sessionType]);
  const weekly = availability.weekly[parseISO(date).getDay()];
  const windows: Array<{ start: string; end: string }> = [];
  if (weekly?.enabled) windows.push({ start: weekly.start, end: weekly.end });
  custom.forEach((c) => windows.push({ start: c.start, end: c.end }));

  const step = Math.max(15, availability.sessionDurationMin + availability.breakDurationMin);
  const lunchS = toMinutes(availability.lunchStart);
  const lunchE = toMinutes(availability.lunchEnd);
  const taken = new Set(bookings.filter((b) => b.date === date && ACTIVE.includes(b.status)).map((b) => b.time));
  const isToday = parseISO(date).toDateString() === now.toDateString();
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const seen = new Set<string>();
  const slots: Slot[] = [];
  windows.forEach((w) => {
    for (let t = toMinutes(w.start); t + availability.sessionDurationMin <= toMinutes(w.end); t += step) {
      const inLunch = t < lunchE && t + availability.sessionDurationMin > lunchS;
      if (inLunch) continue;
      const time = fromMinutes(t);
      if (seen.has(time)) continue;
      seen.add(time);
      const past = isToday && t <= nowMin;
      slots.push({ time, available: !taken.has(time) && !past });
    }
  });
  return slots.sort((a, b) => a.time.localeCompare(b.time));
}

export const availabilityService = {
  async get(): Promise<Availability> {
    return db.availability.get();
  },
  async save(next: Availability): Promise<void> {
    db.availability.set(() => next);
  },
  addBlocked(date: string, reason: string): void {
    db.availability.set((a) => ({ ...a, blocked: [...a.blocked, { id: uid('blk'), date, reason }] }));
  },
  removeBlocked(id: string): void {
    db.availability.set((a) => ({ ...a, blocked: a.blocked.filter((b) => b.id !== id) }));
  },
  addCustom(entry: Omit<Availability['custom'][number], 'id'>): void {
    db.availability.set((a) => ({ ...a, custom: [...a.custom, { ...entry, id: uid('cus') }] }));
  },
  removeCustom(id: string): void {
    db.availability.set((a) => ({ ...a, custom: a.custom.filter((c) => c.id !== id) }));
  },
};
