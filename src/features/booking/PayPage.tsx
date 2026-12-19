import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, MessageCircle, Smartphone } from 'lucide-react';
import { LogoMark } from '@/components/common/Logo';
import { SITE } from '@/config/site';
import { formatINR } from '@/lib/utils/format';

export default function PayPage() {
  const [params] = useSearchParams();
  const [copied, setCopied] = useState(false);

  const ref = params.get('ref') || 'Session Booking';
  const service = params.get('service') || 'Coaching Session';
  const rawAmount = Number(params.get('amount') || '0');
  const amount = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : 0;

  const upiParams = new URLSearchParams({
    pa: SITE.contact.upiId,
    pn: SITE.contact.upiName,
    cu: 'INR',
    tn: `Booking ${ref}`,
    ...(amount > 0 ? { am: String(amount) } : {}),
  });
  const upiUrl = `upi://pay?${upiParams.toString()}`;

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(SITE.contact.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const whatsappConfirm = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    `Hello Gayatri, I have completed the payment for booking *${ref}* (${service}${amount > 0 ? `, ${formatINR(amount)}` : ''}). Attaching the screenshot below.`
  )}`;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream/60 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-burgundy/15 bg-ivory p-7 text-center shadow-soft sm:p-9">
        <div className="flex flex-col items-center">
          <LogoMark size={64} />
          <h1 className="mt-3 font-display text-2xl font-semibold text-burgundy">{SITE.brand}</h1>
          <p className="text-xs tracking-wide text-muted">{SITE.tagline}</p>
        </div>

        <div className="mt-6 rounded-2xl bg-cream/70 px-5 py-4 text-left text-sm">
          <div className="flex justify-between gap-2">
            <span className="text-muted">Reference</span>
            <span className="font-medium text-burgundy">{ref}</span>
          </div>
          <div className="mt-2 flex justify-between gap-2">
            <span className="text-muted">Service</span>
            <span className="text-right font-medium text-ink">{service}</span>
          </div>
          {amount > 0 && (
            <div className="mt-2 flex justify-between gap-2 border-t border-burgundy/10 pt-2">
              <span className="text-muted">Amount to Pay</span>
              <span className="font-display text-lg font-semibold text-burgundy">{formatINR(amount)}</span>
            </div>
          )}
        </div>

        <div className="mt-6">
          <p className="text-sm text-muted">Scan this QR code with any UPI app</p>
          <div className="mx-auto mt-3 inline-flex rounded-2xl border border-burgundy/10 bg-white p-3 shadow-sm">
            <QRCodeSVG value={upiUrl} size={190} level="M" includeMargin />
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-burgundy/15 bg-white px-4 py-2.5 text-sm">
            <span className="text-muted">UPI ID:</span>
            <span className="font-medium text-ink">{SITE.contact.upiId}</span>
            <button
              type="button"
              onClick={copyUpi}
              className="ml-1 rounded-lg p-1 text-burgundy hover:bg-burgundy/10"
              aria-label="Copy UPI ID"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={upiUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory shadow-soft transition hover:bg-burgundy-dark"
          >
            <Smartphone size={18} aria-hidden />
            Pay {amount > 0 ? formatINR(amount) : ''} via UPI App
          </a>
          <a
            href={whatsappConfirm}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-emerald-700"
          >
            <MessageCircle size={18} aria-hidden />
            Send Payment Screenshot on WhatsApp
          </a>
        </div>

        <p className="mt-6 text-xs text-muted">
          <Link to="/" className="underline underline-offset-2 hover:text-burgundy">Back to website</Link>
        </p>
      </div>
    </div>
  );
}
