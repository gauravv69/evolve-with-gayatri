import { Link } from 'react-router-dom';
import { SITE } from '@/config/site';

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <circle cx="12" cy="16" r="8" fill="none" stroke="#773F4B" strokeWidth="1.8" />
      <circle cx="20" cy="16" r="8" fill="none" stroke="#C89A9E" strokeWidth="1.8" />
    </svg>
  );
}

export function Logo({ to = '/', light }: { to?: string; light?: boolean }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5" aria-label={`${SITE.brand} home`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-2xl font-semibold ${light ? 'text-ivory' : 'text-burgundy'}`}>{SITE.brand}</span>
        <span className={`mt-1 text-[11px] tracking-wide ${light ? 'text-rose' : 'text-muted'}`}>{SITE.tagline}</span>
      </span>
    </Link>
  );
}
