import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useServices } from '@/hooks/useData';
import { bookingService } from '@/services/bookingService';
import { SITE } from '@/config/site';
import { formatDate, formatINR, formatTime } from '@/lib/utils/format';
import { Stepper } from './Stepper';
import { ServiceStep } from './steps/ServiceStep';
import { TypeStep } from './steps/TypeStep';
import { DateStep } from './steps/DateStep';
import { TimeStep } from './steps/TimeStep';
import { DetailsStep } from './steps/DetailsStep';
import { SummaryStep } from './steps/SummaryStep';
import { PaymentStep } from './steps/PaymentStep';
import { SuccessStep } from './steps/SuccessStep';
import type { BookingDraft, StepIndex } from './types';
import type { Booking } from '@/types';

const empty: BookingDraft = { serviceId: null, sessionType: 'online', date: null, time: null, details: null };

export default function BookingPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const services = useServices();
  const preselected = services.find((s) => s.id === params.get('service') && s.enabled)?.id ?? null;

  const [draft, setDraft] = useState<BookingDraft>({ ...empty, serviceId: preselected, sessionType: 'online' });
  const [step, setStep] = useState<StepIndex>(preselected ? 1 : 0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);

  const update = (patch: Partial<BookingDraft>) => setDraft((d) => ({ ...d, ...patch }));
  const go = (s: StepIndex) => { setStep(s); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const next = () => go(Math.min(step + 1, 7) as StepIndex);
  const back = () => go(Math.max(step - 1, 0) as StepIndex);

  const canContinue = [!!draft.serviceId, !!draft.sessionType, !!draft.date, !!draft.time][step as number];

  const submit = async () => {
    const { serviceId, sessionType, date, time, details } = draft;
    if (!serviceId || !sessionType || !date || !time || !details) return;
    setSubmitting(true);
    setError(null);
    try {
      const created = await bookingService.create({ serviceId, sessionType, date, time, customerName: details.customerName, email: details.email, phone: `+91 ${details.phone}`, language: details.language, message: details.message || undefined });
      const serviceTitle = services.find((s) => s.id === serviceId)?.title ?? serviceId;
      const upiUrl = `upi://pay?pa=${encodeURIComponent(SITE.contact.upiId)}&pn=${encodeURIComponent(SITE.contact.upiName)}&am=${encodeURIComponent(String(created.amount))}&cu=INR&tn=${encodeURIComponent(`Booking ${created.reference}`)}`;
      const lines = [
        `*New Session Booking Request*`,
        `Hello Gayatri, I would like to request a coaching session:`,
        ``,
        `Reference: ${created.reference}`,
        `Service: ${serviceTitle}`,
        `Session Type: ${sessionType === 'online' ? 'Online' : 'Offline'}`,
        `Date & Time: ${formatDate(date)}, ${formatTime(time)}`,
        `Amount: *${formatINR(created.amount)}*`,
        `Name: ${details.customerName}`,
        `Phone: +91 ${details.phone}`,
        `Email: ${details.email}`,
        `Language: ${details.language.toUpperCase()}`,
        ...(details.message ? [`Message: ${details.message}`] : []),
        ``,
        `━━━━━━━━━━━━━━━━━━━━`,
        `*💳 PAYMENT DETAILS*`,
        `*Amount to Pay:* ${formatINR(created.amount)}`,
        `*UPI ID:* ${SITE.contact.upiId}`,
        ``,
        `*👉 Tap here to pay via UPI:*`,
        `${upiUrl}`,
        `━━━━━━━━━━━━━━━━━━━━`,
        `_Please share the payment screenshot here after completing the payment._`,
      ];
      window.open(`https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
      setBooking(created);
      go(7);
    } catch (e) {
      if (e instanceof Error && e.message === 'slot-taken') {
        setError(t('booking.payment.slotTaken'));
        setDraft((d) => ({ ...d, time: null }));
      } else setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => { setDraft(empty); setBooking(null); setError(null); go(0); };

  const headings = ['service', 'type', 'date', 'time', 'details', 'summary', 'payment'] as const;
  const isLast = step === 7;

  return (
    <section className="section bg-cream/40">
      <div className="container-page max-w-4xl">
        {!isLast && (
          <header className="mb-8 text-center">
            <h1 className="text-4xl sm:text-5xl">{t('booking.title')}</h1>
            <p className="mx-auto mt-3 max-w-xl text-muted">{t('booking.subtitle')}</p>
          </header>
        )}
        {!isLast && <Stepper current={step} />}
        <div className="rounded-[2rem] border border-burgundy/10 bg-ivory p-5 shadow-soft sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              {isLast && booking ? <SuccessStep booking={booking} onReset={reset} /> : (
                <>
                  <h2 className="text-2xl sm:text-3xl">{t(`booking.${headings[step as number]}.title`)}</h2>
                  <p className="mb-6 mt-2 text-muted">{step <= 2 || step === 4 || step === 6 ? t(`booking.${headings[step as number]}.text`) : '\u00A0'}</p>
                  {step === 0 && <ServiceStep value={draft.serviceId} onSelect={(id) => update({ serviceId: id })} />}
                  {step === 1 && <TypeStep value={draft.sessionType} onSelect={(sessionType) => update({ sessionType, date: null, time: null })} />}
                  {step === 2 && draft.sessionType && <DateStep value={draft.date} sessionType={draft.sessionType} onSelect={(date) => update({ date, time: null })} />}
                  {step === 3 && draft.sessionType && <TimeStep date={draft.date} sessionType={draft.sessionType} value={draft.time} onSelect={(time) => update({ time })} />}
                  {step === 4 && <DetailsStep defaults={draft.details} onBack={back} onSubmit={(details) => { update({ details }); next(); }} />}
                  {step === 5 && <SummaryStep draft={draft} onEdit={go} />}
                  {step === 6 && <PaymentStep submitting={submitting} error={error} onBack={back} onSubmit={submit} />}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {(step <= 3 || step === 5) && (
            <div className="mt-8 flex flex-wrap justify-between gap-3">
              <Button variant="secondary" onClick={back} disabled={step === 0}>{t('common.back')}</Button>
              <Button onClick={next} disabled={step <= 3 && !canContinue}>{t('common.continue')}</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
