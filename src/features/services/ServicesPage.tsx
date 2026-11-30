import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useServices } from '@/hooks/useData';
import { ServiceCard } from './ServiceCard';

export function ServicesGrid() {
  const services = useServices().filter((s) => s.enabled);
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => <ServiceCard key={s.id} service={s} />)}
    </div>
  );
}

export default function ServicesPage() {
  const { t } = useTranslation();
  return (
    <section className="section bg-cream/50">
      <div className="container-page">
        <SectionHeading title={t('services.pageTitle')} text={t('services.pageText')} />
        <div className="mt-12"><ServicesGrid /></div>
      </div>
    </section>
  );
}
