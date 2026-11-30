import type { Lang, SessionType } from '@/types';

export interface DetailsValues {
  customerName: string;
  email: string;
  phone: string;
  language: Lang;
  message?: string;
}

export interface BookingDraft {
  serviceId: string | null;
  sessionType: SessionType | null;
  date: string | null;
  time: string | null;
  details: DetailsValues | null;
}

export const STEP_KEYS = ['service', 'type', 'date', 'time', 'details', 'summary', 'payment'] as const;
export type StepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7; // 7 = success
