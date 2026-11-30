import { useTranslation } from 'react-i18next';
import { Building2, Video } from 'lucide-react';
import { useAvailability } from '@/hooks/useData';
import { cn } from '@/lib/utils/cn';
import type { SessionType } from '@/types';

export function TypeStep({ value, onSelect }: { value: SessionType | null; onSelect: (t: SessionType) => void }) {
  const { t } = useTranslation();
  const availability = useAvailability();
  const options: Array<{ id: SessionType; Icon: typeof Video; title: string; text: string }> = [
    { id: 'online', Icon: Video, title: t('booking.type.online'), text: t('booking.type.onlineText') },
    { id: 'offline', Icon: Building2, title: t('booking.type.offline'), text: t('booking.type.offlineText') },
  ];
  return (
    <div role="radiogroup" aria-label={t('booking.type.title')} className="grid gap-4 sm:grid-cols-2">
      {options.map(({ id, Icon, title, text }) => {
        const selected = value === id;
        const disabled = !availability[id];
        return (
          <button key={id} type="button" role="radio" aria-checked={selected} disabled={disabled} onClick={() => onSelect(id)}
            className={cn('rounded-2xl border bg-white p-7 text-left transition disabled:cursor-not-allowed disabled:opacity-50', selected ? 'border-burgundy ring-2 ring-burgundy/20 shadow-lift' : 'border-burgundy/15 hover:border-burgundy/50')}>
            <span className={cn('flex h-12 w-12 items-center justify-center rounded-full', selected ? 'bg-burgundy text-ivory' : 'bg-rose-soft text-burgundy')}><Icon size={22} aria-hidden /></span>
            <h3 className="mt-5 font-display text-xl">{title}</h3>
            <p className="mt-1.5 text-muted">{text}</p>
          </button>
        );
      })}
    </div>
  );
}
