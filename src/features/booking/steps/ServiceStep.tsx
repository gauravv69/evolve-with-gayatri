import { useTranslation } from 'react-i18next';
import { Check, Clock } from 'lucide-react';
import { useServices } from '@/hooks/useData';
import { useServiceText } from '@/hooks/useServiceText';
import { formatINR } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

export function ServiceStep({ value, onSelect }: { value: string | null; onSelect: (id: string) => void }) {
  const { t } = useTranslation();
  const services = useServices().filter((s) => s.enabled);
  const text = useServiceText();
  return (
    <div role="radiogroup" aria-label={t('booking.service.title')} className="grid gap-4 sm:grid-cols-2">
      {services.map((s) => {
        const selected = value === s.id;
        const tx = text(s);
        return (
          <button key={s.id} type="button" role="radio" aria-checked={selected} onClick={() => onSelect(s.id)}
            className={cn('relative rounded-2xl border bg-white p-5 text-left transition', selected ? 'border-burgundy ring-2 ring-burgundy/20 shadow-lift' : 'border-burgundy/15 hover:border-burgundy/50')}>
            {selected && <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-burgundy text-ivory"><Check size={14} aria-hidden /></span>}
            <h3 className="pr-8 font-display text-lg leading-snug">{tx.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{tx.description}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-muted"><Clock size={14} aria-hidden />{t('common.minutes', { count: s.durationMin })}</span>
              <span className="font-display text-lg text-burgundy">{formatINR(s.price)}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
