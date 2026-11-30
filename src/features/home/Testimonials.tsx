import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/common/SectionHeading';

interface Item { quote: string; name: string; context: string }

export function Testimonials() {
  const { t } = useTranslation();
  const items = t('testimonials.items', { returnObjects: true }) as Item[];
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading title={t('testimonials.title')} text={t('testimonials.text')} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <figure key={i} className="card flex h-full flex-col border-dashed p-7">
              <span className="self-start rounded-full bg-rose-soft px-3 py-1 text-xs text-burgundy">{t('testimonials.badge')}</span>
              <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-ink">{it.quote}</blockquote>
              <figcaption className="mt-6 text-sm"><span className="font-medium">{it.name}</span><span className="text-muted"> · {it.context}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
