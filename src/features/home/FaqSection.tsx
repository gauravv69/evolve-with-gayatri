import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FaqAccordion } from '@/features/faq/FaqAccordion';

export function FaqSection() {
  const { t } = useTranslation();
  return (
    <section className="section bg-cream/50">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading align="left" title={t('faq.title')} text={t('faq.text')} />
        <FaqAccordion />
      </div>
    </section>
  );
}
