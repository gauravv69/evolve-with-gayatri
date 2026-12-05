import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/locales/en/common.json';
import mr from '@/locales/mr/common.json';
import hi from '@/locales/hi/common.json';
import { LANG_STORAGE_KEY } from '@/config/site';
import type { Lang } from '@/types';

export const isLang = (v: string | null): v is Lang => v === 'en' || v === 'mr' || v === 'hi';

export function getStoredLang(): Lang | null {
  try {
    const v = sessionStorage.getItem(LANG_STORAGE_KEY);
    return isLang(v) ? v : null;
  } catch {
    return null;
  }
}

export function setLanguage(lang: Lang): void {
  try { sessionStorage.setItem(LANG_STORAGE_KEY, lang); } catch { /* storage unavailable */ }
  void i18n.changeLanguage(lang);
}

void i18n.use(initReactI18next).init({
  resources: { en: { common: en }, mr: { common: mr }, hi: { common: hi } },
  lng: getStoredLang() ?? 'en',
  fallbackLng: 'en',
  defaultNS: 'common',
  ns: ['common'],
  interpolation: { escapeValue: false },
  returnObjects: false,
});

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});
document.documentElement.lang = i18n.language;

export default i18n;
