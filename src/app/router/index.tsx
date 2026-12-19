import { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { PublicLayout } from '@/app/layouts/PublicLayout';
import { AdminLayout } from '@/features/admin/AdminLayout';

const Language = lazy(() => import('@/features/language/LanguagePage'));
const Home = lazy(() => import('@/features/home/HomePage'));
const About = lazy(() => import('@/features/about/AboutPage'));
const Legal = lazy(() => import('@/features/about/LegalPage'));
const Services = lazy(() => import('@/features/services/ServicesPage'));
const Booking = lazy(() => import('@/features/booking/BookingPage'));
const Pay = lazy(() => import('@/features/booking/PayPage'));
const Contact = lazy(() => import('@/features/contact/ContactPage'));
const Faq = lazy(() => import('@/features/faq/FaqPage'));
const AdminLogin = lazy(() => import('@/features/admin/LoginPage'));
const Dashboard = lazy(() => import('@/features/admin/dashboard/DashboardPage'));
const Appointments = lazy(() => import('@/features/admin/appointments/AppointmentsPage'));
const AdminCalendar = lazy(() => import('@/features/admin/calendar/CalendarPage'));
const Availability = lazy(() => import('@/features/admin/availability/AvailabilityPage'));
const ServicesAdmin = lazy(() => import('@/features/admin/services/ServicesAdminPage'));
const Customers = lazy(() => import('@/features/admin/customers/CustomersPage'));
const Payments = lazy(() => import('@/features/admin/payments/PaymentsPage'));
const Profile = lazy(() => import('@/features/admin/settings/SettingsPages').then((m) => ({ default: m.ProfilePage })));
const WebsiteSettings = lazy(() => import('@/features/admin/settings/SettingsPages').then((m) => ({ default: m.WebsiteSettingsPage })));

const router = createBrowserRouter([
  { path: '/language', element: <Language /> },
  { path: '/pay', element: <Pay /> },
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/services', element: <Services /> },
      { path: '/book', element: <Booking /> },
      { path: '/contact', element: <Contact /> },
      { path: '/faq', element: <Faq /> },
      { path: '/privacy', element: <Legal /> },
      { path: '/terms', element: <Legal /> },
    ],
  },
  { path: '/admin/login', element: <AdminLogin /> },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'appointments', element: <Appointments /> },
      { path: 'calendar', element: <AdminCalendar /> },
      { path: 'availability', element: <Availability /> },
      { path: 'services', element: <ServicesAdmin /> },
      { path: 'customers', element: <Customers /> },
      { path: 'payments', element: <Payments /> },
      { path: 'profile', element: <Profile /> },
      { path: 'website', element: <WebsiteSettings /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export function AppRouter() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-muted" role="status">Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
