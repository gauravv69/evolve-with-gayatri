import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ServicesGrid } from '@/features/services/ServicesPage';

export function ServicesSection() {
  const { t } = useTranslation();
  return (
    <section className="section bg-cream/50">
      <div className="container-page">
        <SectionHeading title={t('services.title')} text={t('services.text')} />
        <div className="mt-12"><ServicesGrid /></div>
      </div>
    </section>
  );
}
