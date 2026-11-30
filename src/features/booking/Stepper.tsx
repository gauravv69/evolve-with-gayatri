import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { STEP_KEYS } from './types';

export function Stepper({ current }: { current: number }) {
  const { t } = useTranslation();
  const total = STEP_KEYS.length;
  return (
    <nav aria-label={t('booking.title')} className="mb-8">
      <p className="text-sm text-muted sm:hidden">{t('booking.stepLabel', { current: current + 1, total })} · <span className="font-medium text-ink">{t(`booking.steps.${STEP_KEYS[current]}`)}</span></p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-burgundy/10 sm:hidden"><div className="h-full rounded-full bg-burgundy transition-all" style={{ width: `${((current + 1) / total) * 100}%` }} /></div>
      <ol className="hidden items-center sm:flex">
        {STEP_KEYS.map((k, i) => (
          <li key={k} className={cn('flex items-center', i < total - 1 && 'flex-1')} aria-current={i === current ? 'step' : undefined}>
            <span className="flex flex-col items-center gap-1.5">
              <span className={cn('flex h-8 w-8 items-center justify-center rounded-full border text-sm', i < current && 'border-burgundy bg-burgundy text-ivory', i === current && 'border-burgundy bg-white text-burgundy ring-4 ring-burgundy/10', i > current && 'border-burgundy/20 text-muted')}>
                {i < current ? <Check size={15} aria-hidden /> : i + 1}
              </span>
              <span className={cn('text-xs', i === current ? 'font-medium text-ink' : 'text-muted')}>{t(`booking.steps.${k}`)}</span>
            </span>
            {i < total - 1 && <span aria-hidden className={cn('mx-2 mb-5 h-px flex-1', i < current ? 'bg-burgundy' : 'bg-burgundy/15')} />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
