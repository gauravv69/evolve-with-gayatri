import { Link } from 'react-router-dom';
import { SITE } from '@/config/site';

export function LogoMark({ size = 44, light = false }: { size?: number; light?: boolean }) {
  return (
    <img
      src={light ? '/evg_logo02.svg' : '/evg_logo.svg'}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="shrink-0 object-contain"
      aria-hidden
    />
  );
}

export function Logo({ to = '/', light }: { to?: string; light?: boolean }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5" aria-label={`${SITE.brand} home`}>
      <LogoMark light={light} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-2xl font-semibold ${light ? 'text-ivory' : 'text-burgundy'}`}>{SITE.brand}</span>
        <span className={`mt-1 text-[11px] tracking-wide ${light ? 'text-rose' : 'text-muted'}`}>{SITE.tagline}</span>
      </span>
    </Link>
  );
}
