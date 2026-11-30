import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { SelectField, TextArea, TextField } from '@/components/ui/Field';
import type { Lang } from '@/types';
import type { DetailsValues } from '../types';

export function DetailsStep({ defaults, onBack, onSubmit }: { defaults: DetailsValues | null; onBack: () => void; onSubmit: (v: DetailsValues) => void }) {
  const { t, i18n } = useTranslation();
  const schema = z.object({
    customerName: z.string().trim().min(2, t('booking.details.errors.name')),
    email: z.string().trim().email(t('booking.details.errors.email')),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, t('booking.details.errors.phone')),
    language: z.enum(['en', 'mr', 'hi'], { error: t('booking.details.errors.language') }),
    message: z.string().trim().max(500, t('booking.details.errors.message')).optional(),
  });
  const { register, handleSubmit, formState: { errors } } = useForm<DetailsValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: defaults ?? { customerName: '', email: '', phone: '', language: i18n.language as Lang, message: '' },
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField label={t('booking.details.name')} autoComplete="name" error={errors.customerName?.message} {...register('customerName')} />
      <TextField label={t('booking.details.email')} type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <TextField label={t('booking.details.phone')} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="9876543210" error={errors.phone?.message} {...register('phone')} />
      <SelectField label={t('booking.details.language')} error={errors.language?.message} {...register('language')}>
        <option value="en">English</option><option value="mr">मराठी</option><option value="hi">हिन्दी</option>
      </SelectField>
      <TextArea className="sm:col-span-2" label={t('booking.details.message')} optional={t('common.optional')} hint={t('booking.details.messageHint')} error={errors.message?.message} {...register('message')} />
      <div className="flex flex-wrap justify-between gap-3 sm:col-span-2">
        <Button type="button" variant="secondary" onClick={onBack}>{t('common.back')}</Button>
        <Button type="submit">{t('common.continue')}</Button>
      </div>
    </form>
  );
}
