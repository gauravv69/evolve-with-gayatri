import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { LANGUAGES } from '@/config/site';
import { setLanguage } from '@/i18n';
import { cn } from '@/lib/utils/cn';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation();
  return (
    <div role="group" aria-label={t('common.language')} className={cn('inline-flex items-center gap-1 rounded-full border border-burgundy/15 bg-white/70 p-1', className)}>
      <Globe size={14} className="ml-2 text-muted" aria-hidden />
      {LANGUAGES.map((l) => (
        <button key={l.code} type="button" onClick={() => setLanguage(l.code)} aria-pressed={i18n.language === l.code} lang={l.code}
          className={cn('rounded-full px-3 py-1 text-sm transition-colors', i18n.language === l.code ? 'bg-burgundy text-ivory' : 'text-ink hover:bg-burgundy/5')}>
          {l.native}
        </button>
      ))}
    </div>
  );
}
