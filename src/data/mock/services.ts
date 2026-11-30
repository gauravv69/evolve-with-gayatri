import type { Service } from '@/types';

export const mockServices: Service[] = [
  { id: 'individual', title: 'Individual Relationship Coaching', description: 'One-to-one sessions to understand your patterns, build confidence and communicate with clarity.', durationMin: 60, price: 1500, enabled: true, builtIn: true },
  { id: 'couples', title: 'Couples Relationship Coaching', description: 'A guided space for partners to listen to each other, resolve recurring conflicts and reconnect.', durationMin: 90, price: 2500, enabled: true, builtIn: true },
  { id: 'marriage', title: 'Marriage Guidance', description: 'Practical support for married couples navigating family expectations, change and everyday friction.', durationMin: 75, price: 2000, enabled: true, builtIn: true },
  { id: 'premarital', title: 'Pre-marital Guidance', description: 'Talk through expectations, values and communication before you take the next step together.', durationMin: 75, price: 1800, enabled: true, builtIn: true },
  { id: 'consultation', title: 'Personal Consultation', description: 'A short first conversation to share your situation and decide which kind of support fits you.', durationMin: 30, price: 500, enabled: true, builtIn: true },
];
