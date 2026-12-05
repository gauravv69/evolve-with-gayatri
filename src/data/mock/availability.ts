import type { Availability } from '@/types';
import { addDays, format } from 'date-fns';

const day = (enabled: boolean) => ({ enabled, start: '10:00', end: '18:00' });

export const mockAvailability: Availability = {
  weekly: { 0: day(false), 1: day(true), 2: day(true), 3: day(true), 4: day(true), 5: day(true), 6: { enabled: true, start: '10:00', end: '14:00' } },
  sessionDurationMin: 60,
  breakDurationMin: 0,
  lunchStart: '13:00',
  lunchEnd: '14:00',
  online: true,
  offline: false,
  custom: [],
  blocked: [{ id: 'blk_1', date: format(addDays(new Date(), 9), 'yyyy-MM-dd'), reason: 'Personal leave' }],
};
