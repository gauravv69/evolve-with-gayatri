import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';

interface Step { title: string; text: string }

export function HowItWorks() {
  const { t } = useTranslation();
  const steps = t('how.steps', { returnObjects: true }) as Step[];
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading title={t('how.title')} text={t('how.text')} />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div aria-hidden className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-rose lg:block" />
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <li className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-burgundy/25 bg-ivory font-display text-xl text-burgundy">{i + 1}</span>
                <h3 className="mt-5 text-xl">{s.title}</h3>
                <p className="mt-2 max-w-[16rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
