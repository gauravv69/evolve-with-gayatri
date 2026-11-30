import { useTranslation } from 'react-i18next';
import { mockServices } from '@/data/mock/services';
import type { Service } from '@/types';

/**
 * Built-in services use the translated copy. If the admin edits a built-in service,
 * or adds a new one, their text is shown as written. (With a real backend, store
 * per-language fields in the database instead.)
 */
export function useServiceText() {
  const { t } = useTranslation();
  return (s: Service) => {
    const original = mockServices.find((m) => m.id === s.id);
    const title = original && original.title === s.title ? t(`services.items.${s.id}.title`, { defaultValue: s.title }) : s.title;
    const description = original && original.description === s.description ? t(`services.items.${s.id}.description`, { defaultValue: s.description }) : s.description;
    return { title, description };
  };
}
