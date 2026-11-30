import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import { ButtonLink, Button } from '@/components/ui/Button';
import { useServices } from '@/hooks/useData';
import { useServiceText } from '@/hooks/useServiceText';
import { formatDate, formatTime } from '@/lib/utils/format';
import type { Booking } from '@/types';

export function SuccessStep({ booking, onReset }: { booking: Booking; onReset: () => void }) {
  const { t } = useTranslation();
  const service = useServices().find((s) => s.id === booking.serviceId);
  const text = useServiceText();
  const rows: Array<[string, string]> = [
    [t('booking.summary.service'), service ? text(service).title : booking.serviceId],
    [t('booking.summary.date'), `${formatDate(booking.date)}, ${formatTime(booking.time)}`],
    [t('booking.summary.type'), t(`common.${booking.sessionType}`)],
    [t('booking.success.status'), t('booking.success.awaiting')],
  ];
  return (
    <div className="mx-auto max-w-xl text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle2 size={32} aria-hidden /></span>
      <h2 className="mt-6 text-3xl sm:text-4xl">{t('booking.success.title')}</h2>
      <p className="mt-3 text-lg text-muted">{t('booking.success.text', { name: booking.customerName.split(' ')[0] })}</p>
      <div className="card mt-8 divide-y divide-burgundy/10 text-left">
        <div className="bg-cream/60 px-6 py-5 text-center">
          <p className="text-sm text-muted">{t('booking.success.reference')}</p>
          <p className="mt-1 font-display text-2xl tracking-wide text-burgundy">{booking.reference}</p>
        </div>
        <div className="px-6 py-4"><p className="text-sm text-muted">{t('booking.summary.customer')}</p><p className="font-medium">{booking.customerName}</p></div>
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 px-6 py-4"><span className="text-sm text-muted">{k}</span><span className="text-right font-medium">{v}</span></div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-rose-soft/50 p-5 text-left">
        <h3 className="font-display text-lg">{t('booking.success.next')}</h3>
        <p className="mt-1 text-muted">{t('booking.success.nextText')}</p>
      </div>
      <p className="mt-4 text-xs text-muted">{t('booking.success.demo')}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="secondary" onClick={onReset}>{t('booking.success.again')}</Button>
        <ButtonLink to="/">{t('booking.success.home')}</ButtonLink>
      </div>
    </div>
  );
}
