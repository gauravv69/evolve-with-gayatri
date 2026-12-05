import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Youtube } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SITE } from '@/config/site';
import { cn } from '@/lib/utils/cn';

const links = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/about', key: 'nav.about' },
  { to: '/services', key: 'nav.services' },
  { to: '/contact', key: 'nav.contact' },
];

export function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn('relative py-1 text-[15px] transition-colors hover:text-burgundy', isActive ? 'text-burgundy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-burgundy' : 'text-ink');

  return (
    <header className={cn('sticky top-0 z-50 border-b transition-colors', scrolled || open ? 'border-burgundy/10 bg-ivory/95 backdrop-blur' : 'border-transparent bg-ivory')}>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label={t('nav.menu')} className="hidden items-center gap-8 lg:flex">
          {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{t(l.key)}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-1.5 border-r border-burgundy/15 pr-3 text-burgundy">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full p-1.5 transition-colors hover:bg-burgundy/10">
              <Instagram size={17} />
            </a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full p-1.5 transition-colors hover:bg-burgundy/10">
              <Facebook size={17} />
            </a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-full p-1.5 transition-colors hover:bg-burgundy/10">
              <Youtube size={17} />
            </a>
          </div>
          <LanguageSwitcher />
          <ButtonLink to="/book" size="sm">{t('common.bookSession')}</ButtonLink>
        </div>
        <button type="button" className="rounded-full p-2 text-burgundy hover:bg-burgundy/5 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? t('common.closeMenu') : t('common.openMenu')} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-burgundy/10 bg-ivory lg:hidden">
            <nav aria-label={t('nav.menu')} className="container-page flex flex-col gap-1 py-4">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => cn('rounded-xl px-3 py-3 text-lg', isActive ? 'bg-burgundy/5 text-burgundy' : 'text-ink')}>{t(l.key)}</NavLink>
              ))}
              <NavLink to="/faq" className={({ isActive }) => cn('rounded-xl px-3 py-3 text-lg', isActive ? 'bg-burgundy/5 text-burgundy' : 'text-ink')}>{t('nav.faq')}</NavLink>
              <div className="mt-3 flex flex-col gap-3">
                <div className="flex items-center gap-3 pt-2 text-burgundy">
                  <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-burgundy/20 p-2 hover:bg-burgundy/10">
                    <Instagram size={18} />
                  </a>
                  <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-burgundy/20 p-2 hover:bg-burgundy/10">
                    <Facebook size={18} />
                  </a>
                  <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-full border border-burgundy/20 p-2 hover:bg-burgundy/10">
                    <Youtube size={18} />
                  </a>
                </div>
                <LanguageSwitcher className="self-start" />
                <ButtonLink to="/book" size="lg">{t('common.bookSession')}</ButtonLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
