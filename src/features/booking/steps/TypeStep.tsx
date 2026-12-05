import { useTranslation } from 'react-i18next';
import { Building2, Video } from 'lucide-react';
import { useAvailability } from '@/hooks/useData';
import { cn } from '@/lib/utils/cn';
import type { SessionType } from '@/types';

export function TypeStep({ value, onSelect }: { value: SessionType | null; onSelect: (t: SessionType) => void }) {
  const { t } = useTranslation();
  const availability = useAvailability();
  const options: Array<{ id: SessionType; Icon: typeof Video; title: string; text: string; badge?: string }> = [
    {
      id: 'online',
      Icon: Video,
      title: t('booking.type.online'),
      text: t('booking.type.onlineText'),
      badge: 'Available',
    },
    {
      id: 'offline',
      Icon: Building2,
      title: t('booking.type.offline'),
      text: t('booking.type.offlineText'),
      badge: 'Unavailable',
    },
  ];
  return (
    <div role="radiogroup" aria-label={t('booking.type.title')} className="grid gap-4 sm:grid-cols-2">
      {options.map(({ id, Icon, title, text, badge }) => {
        const selected = value === id;
        const disabled = !availability[id];
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onSelect(id)}
            className={cn(
              'relative rounded-2xl border bg-white p-7 text-left transition',
              disabled
                ? 'cursor-not-allowed border-dashed border-burgundy/15 bg-cream/40 opacity-60'
                : selected
                  ? 'border-burgundy ring-2 ring-burgundy/20 shadow-lift'
                  : 'border-burgundy/15 hover:border-burgundy/50'
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full',
                  disabled
                    ? 'bg-ink/5 text-muted'
                    : selected
                      ? 'bg-burgundy text-ivory'
                      : 'bg-rose-soft text-burgundy'
                )}
              >
                <Icon size={22} aria-hidden />
              </span>
              {badge && (
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 text-xs font-medium',
                    disabled
                      ? 'bg-muted/10 text-muted'
                      : 'bg-emerald-50 text-emerald-700'
                  )}
                >
                  {badge}
                </span>
              )}
            </div>
            <h3 className="mt-5 font-display text-xl">{title}</h3>
            <p className="mt-1.5 text-sm text-muted">{text}</p>
          </button>
        );
      })}
    </div>
  );
}
