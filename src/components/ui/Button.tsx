import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'light';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-burgundy text-ivory hover:bg-burgundy-dark shadow-soft',
  secondary: 'border border-burgundy/30 bg-transparent text-burgundy hover:bg-burgundy/5',
  ghost: 'text-burgundy hover:bg-burgundy/5',
  danger: 'bg-red-700 text-white hover:bg-red-800',
  light: 'bg-ivory text-burgundy hover:bg-white',
};
const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-8 py-4 text-base',
};
const base = 'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50';

interface Common { variant?: Variant; size?: Size; className?: string }

export const Button = forwardRef<HTMLButtonElement, Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }>(
  ({ variant = 'primary', size = 'md', className, loading, children, disabled, ...rest }, ref) => (
    <button ref={ref} disabled={disabled || loading} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {loading && <Loader2 className="animate-spin" size={16} aria-hidden />}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';

export function ButtonLink({ variant = 'primary', size = 'md', className, ...rest }: Common & LinkProps) {
  return <Link className={cn(base, variants[variant], sizes[size], className)} {...rest} />;
}
