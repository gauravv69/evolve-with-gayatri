import { addDays, format } from 'date-fns';
import type { Booking, BookingStatus, Lang, SessionType } from '@/types';
import { mockServices } from './services';

const names = ['Meera Kulkarni', 'Rohan Patil', 'Sneha Deshmukh', 'Aditya Joshi', 'Pooja Shinde', 'Nikhil More', 'Ananya Jadhav', 'Vikram Pawar', 'Kavya Sawant', 'Rahul Gaikwad', 'Isha Bhosale', 'Siddharth Kale', 'Neha Chavan', 'Amit Kamble'];
const times = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
const langs: Lang[] = ['mr', 'en', 'hi'];
const types: SessionType[] = ['online', 'offline'];

// [day offset from today, status]
const plan: Array<[number, BookingStatus]> = [
  [-40, 'completed'], [-33, 'completed'], [-28, 'completed'], [-21, 'completed'], [-18, 'cancelled'], [-14, 'completed'],
  [-9, 'completed'], [-6, 'rejected'], [-3, 'completed'], [1, 'approved'], [2, 'approved'], [3, 'pending'],
  [4, 'pending'], [5, 'approved'], [6, 'pending'], [8, 'pending'], [11, 'approved'], [13, 'pending'],
];

export function buildMockBookings(): Booking[] {
  const today = new Date();
  return plan.map(([offset, status], i) => {
    const service = mockServices[i % mockServices.length];
    const name = names[i % names.length];
    const slug = name.toLowerCase().replace(/[^a-z]+/g, '.');
    return {
      id: `bk_${i + 1}`,
      reference: `GC-${format(addDays(today, offset - 3), 'yyMMdd')}-${String(1000 + i * 37).slice(-4)}`,
      serviceId: service.id,
      sessionType: types[i % 2],
      date: format(addDays(today, offset), 'yyyy-MM-dd'),
      time: times[(i * 3) % times.length],
      durationMin: service.durationMin,
      amount: service.price,
      status,
      customerName: name,
      email: `${slug}@example.com`,
      phone: `+91 9${String(800000000 + i * 1234567).slice(0, 9)}`,
      language: langs[i % 3],
      message: i % 4 === 0 ? 'Sample message: looking for guidance on communication.' : undefined,
      createdAt: addDays(today, offset - 4).toISOString(),
    };
  });
}
