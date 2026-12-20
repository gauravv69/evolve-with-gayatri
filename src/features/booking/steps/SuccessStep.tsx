import { useTranslation } from 'react-i18next';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { ButtonLink, Button } from '@/components/ui/Button';
import { useServices } from '@/hooks/useData';
import { useServiceText } from '@/hooks/useServiceText';
import { SITE } from '@/config/site';
import { formatDate, formatINR, formatTime } from '@/lib/utils/format';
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
  const serviceTitle = service ? text(service).title : booking.serviceId;
  const upiUrl = `upi://pay?pa=${encodeURIComponent(SITE.contact.upiId)}&pn=${encodeURIComponent(SITE.contact.upiName)}&am=${encodeURIComponent(String(booking.amount))}&cu=INR&tn=${encodeURIComponent(`Booking ${booking.reference}`)}`;
  const whatsappLines = [
    `*New Session Booking Request*`,
    `Hello Gayatri, I would like to request a coaching session:`,
    ``,
    `Reference: ${booking.reference}`,
    `Service: ${serviceTitle}`,
    `Session Type: ${booking.sessionType === 'online' ? 'Online' : 'Offline'}`,
    `Date & Time: ${formatDate(booking.date)}, ${formatTime(booking.time)}`,
    `Amount: *${formatINR(booking.amount)}*`,
    `Name: ${booking.customerName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Language: ${booking.language.toUpperCase()}`,
    ...(booking.message ? [`Message: ${booking.message}`] : []),
    ``,
    `━━━━━━━━━━━━━━━━━━━━`,
    `*💳 PAYMENT DETAILS*`,
    `*Amount to Pay:* ${formatINR(booking.amount)}`,
    `*UPI ID:* ${SITE.contact.upiId}`,
    ``,
    `*👉 Tap here to pay via UPI:*`,
    `${upiUrl}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `_Please share the payment screenshot here after completing the payment._`,
  ];
  const whatsappUrl = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(whatsappLines.join('\n'))}`;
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
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-emerald-700"
        >
          <MessageCircle size={18} aria-hidden />
          Send Booking on WhatsApp
        </a>
        <Button variant="secondary" onClick={onReset}>{t('booking.success.again')}</Button>
        <ButtonLink to="/">{t('booking.success.home')}</ButtonLink>
      </div>
    </div>
  );
}
