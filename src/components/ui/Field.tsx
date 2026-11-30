import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

interface Shell { label: string; error?: string; hint?: string; optional?: string; className?: string }

function Shell({ label, error, hint, optional, id, children, className }: Shell & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-ink">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-muted">{optional}</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export const TextField = forwardRef<HTMLInputElement, Shell & InputHTMLAttributes<HTMLInputElement>>(
  ({ label, error, hint, optional, className, ...rest }, ref) => {
    const id = useId();
    return (
      <Shell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
        <input id={id} ref={ref} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cn('field-input', error && 'field-error')} {...rest} />
      </Shell>
    );
  },
);
TextField.displayName = 'TextField';

export const TextArea = forwardRef<HTMLTextAreaElement, Shell & TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ label, error, hint, optional, className, ...rest }, ref) => {
    const id = useId();
    return (
      <Shell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
        <textarea id={id} ref={ref} rows={4} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cn('field-input resize-y', error && 'field-error')} {...rest} />
      </Shell>
    );
  },
);
TextArea.displayName = 'TextArea';

export const SelectField = forwardRef<HTMLSelectElement, Shell & SelectHTMLAttributes<HTMLSelectElement>>(
  ({ label, error, hint, optional, className, children, ...rest }, ref) => {
    const id = useId();
    return (
      <Shell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
        <select id={id} ref={ref} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cn('field-input', error && 'field-error')} {...rest}>{children}</select>
      </Shell>
    );
  },
);
SelectField.displayName = 'SelectField';

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn('relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors', checked ? 'bg-burgundy' : 'bg-stone-300')}>
      <span className={cn('inline-block h-5 w-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-[22px]' : 'translate-x-0.5')} />
    </button>
  );
}
