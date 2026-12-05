import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { SITE } from '@/config/site';
import { useServices } from '@/hooks/useData';
import { useServiceText } from '@/hooks/useServiceText';

export function Footer() {
  const { t } = useTranslation();
  const services = useServices().filter((s) => s.enabled);
  const text = useServiceText();
  const col = 'text-sm text-ivory/75 hover:text-white';
  return (
    <footer className="bg-burgundy-dark text-ivory">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/75">{t('footer.about')}</p>
          <div className="mt-5 flex gap-3">
            {[['Instagram', Instagram, SITE.social.instagram], ['Facebook', Facebook, SITE.social.facebook], ['YouTube', Youtube, SITE.social.youtube]].map(([label, Icon, href]) => {
              const I = Icon as typeof Instagram;
              return (
                <a
                  key={label as string}
                  href={href as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label as string}
                  className="rounded-full border border-ivory/25 p-2.5 transition-colors hover:border-ivory hover:bg-white/10"
                >
                  <I size={20} />
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg text-white">{t('footer.explore')}</h3>
          <ul className="mt-4 space-y-2.5">
            {[['/', 'nav.home'], ['/about', 'nav.about'], ['/services', 'nav.services'], ['/book', 'common.bookSession'], ['/contact', 'nav.contact'], ['/faq', 'nav.faq']].map(([to, k]) => (
              <li key={to}><Link to={to} className={col}>{t(k)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-white">{t('footer.services')}</h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => <li key={s.id}><Link to={`/book?service=${s.id}`} className={col}>{text(s).title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-white">{t('footer.contact')}</h3>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0" />{SITE.contact.email}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0" />{SITE.contact.phone}</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" />{SITE.contact.address}</li>
          </ul>
          <p className="mt-3 text-xs text-ivory/50">{t('footer.sampleNote')}</p>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.brand}. {t('footer.rights')}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-white">{t('footer.privacy')}</Link>
            <Link to="/terms" className="hover:text-white">{t('footer.terms')}</Link>
            <Link to="/admin" className="hover:text-white">{t('footer.adminLink')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
