import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { FaqAccordion } from './FaqAccordion';

export default function FaqPage() {
  const { t } = useTranslation();
  return (
    <section className="section">
      <div className="container-page max-w-3xl">
        <SectionHeading title={t('faq.title')} text={t('faq.text')} />
        <div className="mt-10"><FaqAccordion /></div>
        <div className="mt-10 text-center"><ButtonLink to="/book">{t('common.bookSession')}</ButtonLink></div>
      </div>
    </section>
  );
}
