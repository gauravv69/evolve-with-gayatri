import type { ReactNode } from 'react';
import { useServices } from '@/hooks/useData';

export function PageHeader({ title, text, actions }: { title: string; text?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl">{title}</h1>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      {actions}
    </div>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 font-display text-3xl text-burgundy">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

/** Wide tables scroll inside their own container so the page never overflows horizontally. */
export function TableWrap({ children }: { children: ReactNode }) {
  return <div className="card overflow-hidden"><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm">{children}</table></div></div>;
}
export const th = 'whitespace-nowrap bg-cream/60 px-4 py-3 text-xs font-medium text-muted';
export const td = 'px-4 py-3.5 align-middle';

export function useServiceName() {
  const services = useServices();
  return (id: string) => services.find((s) => s.id === id)?.title ?? 'Removed service';
}
