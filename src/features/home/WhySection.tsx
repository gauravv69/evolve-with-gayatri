import { useTranslation } from 'react-i18next';
import { HeartHandshake, Lock, Sprout, Compass } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

const icons = [HeartHandshake, Lock, Sprout, Compass];
interface Item { title: string; text: string }

export function WhySection() {
  const { t } = useTranslation();
  const items = t('why.items', { returnObjects: true }) as Item[];
  return (
    <section className="section bg-burgundy text-ivory">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-ivory sm:text-4xl lg:text-[2.75rem]">{t('why.title')}</h2>
          <p className="mt-4 text-lg text-ivory/75">{t('why.text')}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-ivory/15 bg-white/5 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/25 text-rose-soft"><Icon size={22} aria-hidden /></span>
                  <h3 className="mt-5 text-xl text-ivory">{it.title}</h3>
                  <p className="mt-2 leading-relaxed text-ivory/70">{it.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
