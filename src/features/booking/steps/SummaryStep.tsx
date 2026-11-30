import { useTranslation } from 'react-i18next';
import { useServices } from '@/hooks/useData';
import { useServiceText } from '@/hooks/useServiceText';
import { formatDate, formatINR, formatTime } from '@/lib/utils/format';
import type { BookingDraft, StepIndex } from '../types';

export function SummaryStep({ draft, onEdit }: { draft: BookingDraft; onEdit: (s: StepIndex) => void }) {
  const { t } = useTranslation();
  const service = useServices().find((s) => s.id === draft.serviceId);
  const text = useServiceText();
  if (!service || !draft.details || !draft.date || !draft.time || !draft.sessionType) return null;
  const d = draft.details;
  const langName = { en: 'English', mr: 'मराठी', hi: 'हिन्दी' }[d.language];
  const rows: Array<[string, string, StepIndex]> = [
    [t('booking.summary.service'), text(service).title, 0],
    [t('booking.summary.type'), t(`common.${draft.sessionType}`), 1],
    [t('booking.summary.date'), formatDate(draft.date), 2],
    [t('booking.summary.time'), formatTime(draft.time), 3],
    [t('booking.summary.duration'), t('common.minutes', { count: service.durationMin }), 0],
  ];
  return (
    <dl className="card divide-y divide-burgundy/10">
      {rows.map(([k, v, step]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 px-6 py-4">
          <dt className="text-sm text-muted">{k}</dt>
          <dd className="flex flex-wrap items-baseline justify-end gap-x-3 text-right font-medium">{v}<button type="button" onClick={() => onEdit(step)} className="text-xs font-normal text-burgundy underline underline-offset-2">{t('booking.summary.edit')}</button></dd>
        </div>
      ))}
      <div className="px-6 py-4">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-sm text-muted">{t('booking.summary.customer')}</dt>
          <dd><button type="button" onClick={() => onEdit(4)} className="text-xs text-burgundy underline underline-offset-2">{t('booking.summary.edit')}</button></dd>
        </div>
        <p className="mt-1 font-medium">{d.customerName}</p>
        <p className="break-words text-sm text-muted">{d.email} · +91 {d.phone} · {langName}</p>
        {d.message && <p className="mt-2 break-words rounded-xl bg-cream p-3 text-sm text-muted">{d.message}</p>}
      </div>
      <div className="flex items-baseline justify-between bg-cream/60 px-6 py-5">
        <dt className="font-display text-lg">{t('booking.summary.total')}</dt>
        <dd className="font-display text-3xl text-burgundy">{formatINR(service.price)}</dd>
      </div>
    </dl>
  );
}
