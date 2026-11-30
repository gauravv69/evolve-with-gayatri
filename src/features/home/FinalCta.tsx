import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/Button';
import { SmartImage } from '@/components/common/SmartImage';
import { SITE } from '@/config/site';

export function FinalCta() {
  const { t } = useTranslation();
  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-burgundy-dark">
          <SmartImage src={SITE.images.cta} alt="" aria-hidden className="absolute inset-0 h-full w-full opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy-dark via-burgundy-dark/90 to-burgundy-dark/40" aria-hidden />
          <div className="relative px-7 py-16 sm:px-14 sm:py-20 lg:max-w-3xl">
            <h2 className="text-3xl leading-tight text-ivory sm:text-5xl">{t('cta.title')}</h2>
            <p className="mt-4 max-w-lg text-lg text-ivory/80">{t('cta.text')}</p>
            <ButtonLink to="/book" variant="light" size="lg" className="mt-8">{t('cta.button')}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
