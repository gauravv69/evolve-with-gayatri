import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ButtonLink } from '@/components/ui/Button';
import { SmartImage } from '@/components/common/SmartImage';
import { SITE } from '@/config/site';
import { Quote } from 'lucide-react';

export function Hero() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const enter = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } });
  return (
    <section className="relative overflow-hidden bg-cream/60">
      {/* two overlapping rings echo the logo mark */}
      <svg aria-hidden className="pointer-events-none absolute -right-24 top-10 hidden h-[520px] w-[520px] text-rose/40 lg:block" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.6">
        <circle cx="80" cy="100" r="70" /><circle cx="120" cy="100" r="70" />
      </svg>
      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <motion.h1 {...enter(0)} className="text-[2.5rem] font-semibold leading-[1.12] sm:text-6xl lg:text-[4.25rem]">{t('hero.title')}</motion.h1>
          <motion.p {...enter(0.12)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{t('hero.text')}</motion.p>
          <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/book" size="lg">{t('common.bookSession')}</ButtonLink>
            <ButtonLink to="/services" variant="secondary" size="lg">{t('common.exploreServices')}</ButtonLink>
          </motion.div>
          <motion.p {...enter(0.36)} className="mt-8 text-sm text-muted">{t('hero.note')}</motion.p>
        </div>
        <motion.div {...enter(0.2)} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <SmartImage src={SITE.images.hero} alt={t('hero.imageAlt')} className="aspect-[4/5] w-full rounded-arch shadow-lift" />
          <SmartImage src={SITE.images.heroSmall} alt="" aria-hidden className="absolute -bottom-6 -left-4 hidden h-32 w-32 rounded-full border-4 border-ivory shadow-lift sm:block lg:-left-10 lg:h-40 lg:w-40" />
          <div className="absolute -right-2 bottom-10 max-w-[13rem] rounded-2xl bg-white p-4 shadow-lift sm:-right-6">
            <Quote size={18} className="text-rose" aria-hidden />
            <p className="mt-1 font-display text-base leading-snug text-burgundy">{t('hero.quote')}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
