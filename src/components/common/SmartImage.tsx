import { useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

/** Falls back to a soft tinted block if a remote photo cannot load, so layouts never break. */
export function SmartImage({ className, alt, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className={cn('bg-gradient-to-br from-rose-soft to-cream', className)} />;
  }
  return <img alt={alt} loading="lazy" onError={() => setFailed(true)} className={cn('object-cover', className)} {...rest} />;
}
