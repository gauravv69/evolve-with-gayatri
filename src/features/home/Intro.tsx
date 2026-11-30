import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/Button';
import { SmartImage } from '@/components/common/SmartImage';
import { Reveal } from '@/components/common/Reveal';
import { SITE } from '@/config/site';

export function Intro() {
  const { t } = useTranslation();
  return (
    <section className="section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="mx-auto w-full max-w-sm lg:max-w-md">
          <SmartImage src={SITE.images.portrait} alt={t('intro.imageAlt')} className="aspect-[4/5] w-full rounded-arch shadow-lift" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-sm text-burgundy">{t('intro.role')}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">{t('intro.title')}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/85">{t('intro.text')}</p>
          <p className="mt-4 leading-relaxed text-muted">{t('intro.text2')}</p>
          <ButtonLink to="/about" variant="secondary" className="mt-8">{t('common.learnMore')}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
