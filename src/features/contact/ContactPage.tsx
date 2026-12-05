import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Instagram, Facebook, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { SITE } from '@/config/site';
import { delay } from '@/lib/utils/store';

export default function ContactPage() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(2, t('contact.errors.name')),
    email: z.string().trim().email(t('contact.errors.email')),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, t('contact.errors.phone')),
    subject: z.string().trim().min(3, t('contact.errors.subject')),
    message: z.string().trim().min(10, t('contact.errors.message')),
  });
  type Values = z.infer<typeof schema>;

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema), mode: 'onTouched' });

  const onSubmit = async () => {
    await delay(600); // placeholder for the future contact endpoint
    setSent(true);
    reset();
  };

  const info = [
    { Icon: Mail, text: SITE.contact.email },
    { Icon: Phone, text: SITE.contact.phone },
    { Icon: MapPin, text: SITE.contact.address },
    { Icon: Clock, text: SITE.contact.hours },
  ];

  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h1 className="text-4xl leading-tight sm:text-5xl">{t('contact.title')}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{t('contact.text')}</p>
          <div className="card mt-10 p-7">
            <h2 className="text-xl">{t('contact.detailsTitle')}</h2>
            <ul className="mt-5 space-y-4">
              {info.map(({ Icon, text }) => (
                <li key={text} className="flex gap-3"><Icon size={20} className="mt-0.5 shrink-0 text-burgundy" aria-hidden /><span className="break-words">{text}</span></li>
              ))}
            </ul>
            <div className="mt-6 border-t border-burgundy/10 pt-5">
              <p className="text-sm font-medium text-ink">Connect on Social Media</p>
              <div className="mt-3 flex gap-3">
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-burgundy/15 bg-white/60 px-3.5 py-2 text-sm text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                  aria-label="Instagram"
                >
                  <Instagram size={18} className="text-burgundy" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-burgundy/15 bg-white/60 px-3.5 py-2 text-sm text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                  aria-label="Facebook"
                >
                  <Facebook size={18} className="text-burgundy" />
                  <span>Facebook</span>
                </a>
                <a
                  href={SITE.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-burgundy/15 bg-white/60 px-3.5 py-2 text-sm text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                  aria-label="YouTube"
                >
                  <Youtube size={18} className="text-burgundy" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
            <p className="mt-5 text-xs text-muted">{t('contact.placeholderNote')}</p>
          </div>
        </div>
        <div className="card p-6 sm:p-9">
          {sent && (
            <div role="status" className="mb-6 flex gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-900">
              <CheckCircle2 className="mt-0.5 shrink-0" size={20} aria-hidden /><p>{t('contact.sent')}</p>
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
            <TextField label={t('contact.name')} autoComplete="name" error={errors.name?.message} {...register('name')} />
            <TextField label={t('contact.email')} type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
            <TextField label={t('contact.phone')} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} error={errors.phone?.message} {...register('phone')} />
            <TextField label={t('contact.subject')} error={errors.subject?.message} {...register('subject')} />
            <TextArea className="sm:col-span-2" label={t('contact.message')} error={errors.message?.message} {...register('message')} />
            <div className="sm:col-span-2"><Button type="submit" size="lg" loading={isSubmitting}>{isSubmitting ? t('contact.sending') : t('contact.send')}</Button></div>
          </form>
        </div>
      </div>
    </section>
  );
}
