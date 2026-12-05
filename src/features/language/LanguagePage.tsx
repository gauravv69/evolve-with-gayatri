import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LANGUAGES } from '@/config/site';
import { setLanguage } from '@/i18n';
import { LogoMark } from '@/components/common/Logo';
import { SmartImage } from '@/components/common/SmartImage';
import { SITE } from '@/config/site';
import type { Lang } from '@/types';

const greetings: Record<Lang, string> = { en: 'Welcome', mr: 'स्वागत आहे', hi: 'स्वागत है' };
const blurbs: Record<Lang, string> = { en: 'Continue in English', mr: 'मराठीत पुढे जा', hi: 'हिन्दी में आगे बढ़ें' };

export default function LanguagePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const choose = (code: Lang) => {
    setLanguage(code);
    navigate('/', { replace: true });
  };
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="flex items-center gap-4">
          <LogoMark size={130} />
          <div className="mt-3 flex flex-col leading-none">
            <span className="font-display text-2xl font-semibold text-burgundy">{SITE.brand}</span>
            <span className="mt-1 text-xs tracking-wide text-muted">{SITE.tagline}</span>
          </div>
        </div>
        <h1 className="mt-10 text-4xl leading-tight sm:text-5xl">{t('lang.title')}</h1>
        <p className="mt-4 max-w-md text-lg text-muted">{t('lang.subtitle')}</p>
        <ul className="mt-10 grid max-w-lg gap-3">
          {LANGUAGES.map((l, i) => (
            <motion.li key={l.code} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
              <button type="button" onClick={() => choose(l.code)} lang={l.code}
                className="group flex w-full items-center justify-between rounded-2xl border border-burgundy/15 bg-white px-6 py-5 text-left shadow-soft transition hover:border-burgundy hover:shadow-lift">
                <span>
                  <span className="block font-display text-2xl text-burgundy">{l.native}</span>
                  <span className="mt-0.5 block text-sm text-muted">{blurbs[l.code]}</span>
                </span>
                <span className="hidden text-sm text-rose sm:block">{greetings[l.code]}</span>
              </button>
            </motion.li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{t('lang.hint')}</p>
      </section>
      <div className="relative hidden bg-cream lg:block">
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <SmartImage src={SITE.images.hero} alt="" className="h-[78%] w-[70%] rounded-arch shadow-lift" />
        </div>
      </div>
    </div>
  );
}
