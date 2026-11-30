export type SessionType = 'online' | 'offline';
export type Lang = 'en' | 'mr' | 'hi';

export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded';
export type PaymentMethod = 'UPI' | 'Google Pay' | 'PhonePe' | 'Paytm' | 'Card' | 'Net Banking';

export interface Service {
  id: string;
  title: string; // admin-editable; the public site shows translated copy for the built-in services
  description: string;
  durationMin: number;
  price: number;
  enabled: boolean;
  builtIn?: boolean;
}

export interface Booking {
  id: string;
  reference: string;
  serviceId: string;
  sessionType: SessionType;
  date: string; // yyyy-MM-dd
  time: string; // HH:mm
  durationMin: number;
  amount: number;
  status: BookingStatus;
  customerName: string;
  email: string;
  phone: string;
  language: Lang;
  message?: string;
  createdAt: string; // ISO
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Payment {
  id: string;
  transactionId: string;
  bookingId: string;
  customerName: string;
  amount: number;
  method: PaymentMethod;
  date: string; // yyyy-MM-dd
  status: PaymentStatus;
}

export interface DaySchedule {
  enabled: boolean;
  start: string; // HH:mm
  end: string;
}

export interface CustomAvailability {
  id: string;
  date: string;
  start: string;
  end: string;
  online: boolean;
  offline: boolean;
}

export interface BlockedDate {
  id: string;
  date: string;
  reason: string;
}

export interface Availability {
  weekly: Record<number, DaySchedule>; // 0 = Sunday
  sessionDurationMin: number;
  breakDurationMin: number;
  lunchStart: string;
  lunchEnd: string;
  online: boolean;
  offline: boolean;
  custom: CustomAvailability[];
  blocked: BlockedDate[];
}

export interface Slot {
  time: string;
  available: boolean;
}

export interface NewBookingInput {
  serviceId: string;
  sessionType: SessionType;
  date: string;
  time: string;
  customerName: string;
  email: string;
  phone: string;
  language: Lang;
  message?: string;
}
