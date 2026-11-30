import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Building, CreditCard, Info, Smartphone, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

const methods: Array<{ id: string; label: string; Icon?: LucideIcon; initials?: string }> = [
  { id: 'upi', label: 'UPI', Icon: Smartphone },
  { id: 'gpay', label: 'Google Pay', initials: 'G' },
  { id: 'phonepe', label: 'PhonePe', initials: 'P' },
  { id: 'paytm', label: 'Paytm', initials: 'Pt' },
  { id: 'card', label: 'Cards', Icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', Icon: Building },
];

interface Props { submitting: boolean; error: string | null; onBack: () => void; onSubmit: () => void }

export function PaymentStep({ submitting, error, onBack, onSubmit }: Props) {
  const { t } = useTranslation();
  const [method, setMethod] = useState('upi');
  return (
    <div>
      <div role="note" className="flex gap-3 rounded-2xl border border-burgundy/20 bg-rose-soft/50 p-5">
        <Info className="mt-0.5 shrink-0 text-burgundy" size={20} aria-hidden />
        <p className="leading-relaxed text-ink/90">{t('booking.payment.notice')}</p>
      </div>
      <h3 className="mt-8 font-display text-lg">{t('booking.payment.methods')}</h3>
      <p className="text-sm text-muted">{t('booking.payment.text')}</p>
      <div role="radiogroup" aria-label={t('booking.payment.methods')} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {methods.map(({ id, label, Icon, initials }) => {
          const selected = method === id;
          return (
            <button key={id} type="button" role="radio" aria-checked={selected} onClick={() => setMethod(id)}
              className={cn('flex items-center gap-3 rounded-2xl border bg-white px-4 py-4 text-left transition', selected ? 'border-burgundy ring-2 ring-burgundy/15' : 'border-burgundy/15 hover:border-burgundy/50')}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-sm font-semibold text-burgundy">
                {Icon ? <Icon size={18} aria-hidden /> : initials}
              </span>
              <span className="text-sm font-medium">{label}</span>
            </button>
          );
        })}
      </div>
      {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      <div className="mt-8 flex flex-wrap justify-between gap-3">
        <Button variant="secondary" onClick={onBack} disabled={submitting}>{t('common.back')}</Button>
        <Button size="lg" onClick={onSubmit} loading={submitting}>{submitting ? t('booking.payment.submitting') : t('booking.payment.submit')}</Button>
      </div>
    </div>
  );
}
