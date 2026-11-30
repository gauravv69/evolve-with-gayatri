import { useTranslation } from 'react-i18next';
import { Clock } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { useServiceText } from '@/hooks/useServiceText';
import { formatINR } from '@/lib/utils/format';
import type { Service } from '@/types';

export function ServiceCard({ service }: { service: Service }) {
  const { t } = useTranslation();
  const text = useServiceText()(service);
  return (
    <article className="card flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-lift">
      <h3 className="text-2xl leading-snug">{text.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{text.description}</p>
      <div className="mt-6 flex items-end justify-between gap-3 border-t border-burgundy/10 pt-5">
        <div>
          <p className="flex items-center gap-1.5 text-sm text-muted"><Clock size={15} aria-hidden />{t('common.minutes', { count: service.durationMin })}</p>
          <p className="mt-1 font-display text-2xl text-burgundy">{formatINR(service.price)}</p>
          <p className="text-xs text-muted">{t('services.samplePrice')}</p>
        </div>
        <ButtonLink to={`/book?service=${service.id}`} size="sm">{t('common.bookNow')}</ButtonLink>
      </div>
    </article>
  );
}
