import { useTranslation } from 'react-i18next';
import { CheckCircle2, MessageCircle, Smartphone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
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
  const whatsappLines = [
    `Hello Gayatri, I would like to request a coaching session:`,
    `Reference: ${booking.reference}`,
    `Service: ${service ? text(service).title : booking.serviceId}`,
    `Session Type: ${booking.sessionType === 'online' ? 'Online' : 'Offline'}`,
    `Date & Time: ${formatDate(booking.date)}, ${formatTime(booking.time)}`,
    `Name: ${booking.customerName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Language: ${booking.language.toUpperCase()}`,
    ...(booking.message ? [`Message: ${booking.message}`] : []),
  ];
  const whatsappUrl = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(whatsappLines.join('\n'))}`;
  const upiUrl = `upi://pay?pa=${encodeURIComponent(SITE.contact.upiId)}&pn=${encodeURIComponent(SITE.contact.upiName)}&am=${encodeURIComponent(String(booking.amount))}&cu=INR&tn=${encodeURIComponent(`Booking ${booking.reference}`)}`;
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
      <div className="mt-6 rounded-2xl border border-burgundy/15 bg-white p-6 text-center shadow-soft">
        <h3 className="font-display text-xl text-burgundy">Pay via UPI</h3>
        <p className="mt-1 text-sm text-muted">Scan the QR code below or tap the button on mobile to pay <span className="font-semibold text-ink">{formatINR(booking.amount)}</span>.</p>
        <div className="mx-auto mt-4 inline-flex rounded-2xl border border-burgundy/10 bg-white p-3">
          <QRCodeSVG value={upiUrl} size={180} level="M" includeMargin />
        </div>
        <p className="mt-3 text-xs text-muted">UPI ID: <span className="font-medium text-ink">{SITE.contact.upiId}</span></p>
        <div className="mt-4">
          <a
            href={upiUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory shadow-soft transition hover:bg-burgundy-dark"
          >
            <Smartphone size={17} aria-hidden />
            Pay {formatINR(booking.amount)} via UPI App
          </a>
        </div>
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
