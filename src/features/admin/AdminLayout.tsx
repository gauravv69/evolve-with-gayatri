import { useEffect, useState } from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, CalendarDays, CalendarClock, ClipboardList, CreditCard, Globe, HeartHandshake, LayoutDashboard, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Settings, Users, X, type LucideIcon } from 'lucide-react';
import { LogoMark } from '@/components/common/Logo';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { cn } from '@/lib/utils/cn';

interface NavItem { to: string; label: string; Icon: LucideIcon; end?: boolean }
const groups: Array<{ title: string; items: NavItem[] }> = [
  { title: 'Overview', items: [{ to: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true }] },
  { title: 'Management', items: [
    { to: '/admin/appointments', label: 'Appointments', Icon: ClipboardList },
    { to: '/admin/calendar', label: 'Calendar', Icon: CalendarDays },
    { to: '/admin/availability', label: 'Availability', Icon: CalendarClock },
    { to: '/admin/services', label: 'Services', Icon: HeartHandshake },
  ] },
  { title: 'Customers', items: [
    { to: '/admin/customers', label: 'Customers', Icon: Users },
    { to: '/admin/payments', label: 'Payments', Icon: CreditCard },
  ] },
  { title: 'Settings', items: [
    { to: '/admin/profile', label: 'Profile', Icon: Settings },
    { to: '/admin/website', label: 'Website Settings', Icon: Globe },
  ] },
];

export function AdminLayout() {
  const { isAuthed, email, logout } = useAdminAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (!isAuthed) return <Navigate to="/admin/login" replace />;

  const nav = (compact: boolean) => (
    <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 py-4">
      {groups.map((g) => (
        <div key={g.title} className="mb-5">
          {!compact && <p className="mb-1.5 px-3 text-xs text-ivory/50">{g.title}</p>}
          <ul className="space-y-0.5">
            {g.items.map(({ to, label, Icon, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} title={compact ? label : undefined}
                  className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors', compact && 'justify-center', isActive ? 'bg-white/15 text-white' : 'text-ivory/75 hover:bg-white/10 hover:text-white')}>
                  <Icon size={19} aria-hidden /><span className={cn(compact && 'sr-only')}>{label}</span>
                </NavLink>
              </li>
            ))}
            {g.title === 'Settings' && (
              <li>
                <button type="button" onClick={() => { logout(); navigate('/admin/login'); }} title={compact ? 'Logout' : undefined}
                  className={cn('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ivory/75 hover:bg-white/10 hover:text-white', compact && 'justify-center')}>
                  <LogOut size={19} aria-hidden /><span className={cn(compact && 'sr-only')}>Logout</span>
                </button>
              </li>
            )}
          </ul>
        </div>
      ))}
    </nav>
  );

  const brand = (compact: boolean) => (
    <div className={cn('flex h-16 items-center gap-2.5 border-b border-white/10 px-5', compact && 'justify-center px-0')}>
      <span className="rounded-lg bg-ivory p-1"><LogoMark size={22} /></span>
      {!compact && <span className="font-display text-lg text-white">Gayatri Admin</span>}
    </div>
  );

  return (
    <div className="min-h-screen bg-cream/40 lg:flex">
      <aside className={cn('sticky top-0 hidden h-screen shrink-0 flex-col bg-burgundy-dark transition-[width] duration-200 lg:flex', collapsed ? 'w-[72px]' : 'w-64')}>
        {brand(collapsed)}
        {nav(collapsed)}
        <button type="button" onClick={() => setCollapsed((c) => !c)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="m-3 flex items-center justify-center gap-2 rounded-xl p-2.5 text-sm text-ivory/70 hover:bg-white/10 hover:text-white">
          {collapsed ? <PanelLeftOpen size={19} /> : <><PanelLeftClose size={19} /><span>Collapse</span></>}
        </button>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setMobileOpen(false)} aria-hidden />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-burgundy-dark">
            <div className="flex items-center justify-between pr-3">{brand(false)}<button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="text-ivory"><X size={22} /></button></div>
            {nav(false)}
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-burgundy/10 bg-ivory/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button type="button" className="rounded-full p-2 text-burgundy hover:bg-burgundy/5 lg:hidden" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={22} /></button>
            <span className="hidden items-center gap-2 text-sm text-muted sm:flex"><BarChart3 size={16} aria-hidden />Demo data. Changes reset when the page reloads.</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a href="/" className="text-burgundy underline underline-offset-2">View website</a>
            <span className="hidden max-w-[12rem] truncate text-muted sm:block">{email}</span>
          </div>
        </header>
        <main className="p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
