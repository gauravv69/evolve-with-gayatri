import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ui/Button';
import { SmartImage } from '@/components/common/SmartImage';
import { SITE } from '@/config/site';

interface Value { title: string; text: string }

export default function AboutPage() {
  const { t } = useTranslation();
  const story = t('about.story', { returnObjects: true }) as string[];
  const values = t('about.values', { returnObjects: true }) as Value[];
  return (
    <>
      <section className="section bg-cream/60">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">{t('about.title')}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">{t('about.subtitle')}</p>
          </div>
          <SmartImage src={SITE.images.about} alt={t('about.imageAlt')} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-arch shadow-lift" />
        </div>
      </section>
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="text-3xl sm:text-4xl">{t('about.storyTitle')}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            {story.map((p, i) => <p key={i}>{p}</p>)}
            <p className="text-sm text-muted">{t('meta.sample')}</p>
          </div>
        </div>
      </section>
      <section className="section bg-cream/50">
        <div className="container-page">
          <h2 className="text-3xl sm:text-4xl">{t('about.approachTitle')}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={i} className="card p-7">
                <h3 className="text-xl">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <p className="font-display text-2xl">{t('about.cta')}</p>
            <ButtonLink to="/book">{t('common.bookSession')}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
