import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog, Modal } from '@/components/ui/Modal';
import { TextArea, TextField, Toggle } from '@/components/ui/Field';
import { EmptyState } from '@/components/common/EmptyState';
import { useServices } from '@/hooks/useData';
import { useToast } from '@/hooks/useToast';
import { serviceService } from '@/services/serviceService';
import { formatINR } from '@/lib/utils/format';
import type { Service } from '@/types';
import { PageHeader } from '../shared';

const schema = z.object({
  title: z.string().trim().min(3, 'Enter a service name (at least 3 characters).'),
  description: z.string().trim().min(10, 'Add a short description (at least 10 characters).'),
  durationMin: z.coerce.number({ error: 'Enter the duration in minutes.' }).int().min(15, 'Minimum is 15 minutes.').max(240, 'Maximum is 240 minutes.'),
  price: z.coerce.number({ error: 'Enter a price.' }).min(0, 'Price cannot be negative.').max(100000, 'Price looks too high.'),
  enabled: z.boolean(),
});
type FormIn = z.input<typeof schema>;
type FormOut = z.output<typeof schema>;

function ServiceForm({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const { notify } = useToast();
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormIn, unknown, FormOut>({
    resolver: zodResolver(schema),
    defaultValues: service ? { title: service.title, description: service.description, durationMin: service.durationMin, price: service.price, enabled: service.enabled } : { title: '', description: '', durationMin: 60, price: 1000, enabled: true },
  });
  const onSubmit = async (v: FormOut) => {
    if (service) { await serviceService.update(service.id, v); notify('Service updated'); }
    else { await serviceService.create(v); notify('Service added'); }
    onClose();
  };
  return (
    <form id="service-form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <TextField label="Service name" error={errors.title?.message} {...register('title')} />
      <TextArea label="Description" error={errors.description?.message} {...register('description')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Duration (minutes)" type="number" step={5} error={errors.durationMin?.message} {...register('durationMin')} />
        <TextField label="Price (INR)" type="number" step={50} error={errors.price?.message} {...register('price')} />
      </div>
      <label className="flex items-center justify-between rounded-xl bg-cream/60 px-4 py-3 text-sm"><span>Show on website and allow bookings</span><Toggle checked={!!watch('enabled')} onChange={(v) => setValue('enabled', v)} label="Enabled" /></label>
      <div className="flex justify-end gap-3 pt-2"><Button type="button" variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit" loading={isSubmitting}>{service ? 'Save changes' : 'Add service'}</Button></div>
    </form>
  );
}

export default function ServicesAdminPage() {
  const services = useServices();
  const { notify } = useToast();
  const [editing, setEditing] = useState<Service | 'new' | null>(null);
  const [deleting, setDeleting] = useState<Service | null>(null);

  return (
    <>
      <PageHeader title="Services" text="Control what clients can book." actions={<Button onClick={() => setEditing('new')}><Plus size={16} />Add service</Button>} />
      {services.length === 0 ? <div className="card"><EmptyState title="No services yet" text="Add your first service so clients can book it." action={<Button onClick={() => setEditing('new')}>Add service</Button>} /></div> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((s) => (
            <article key={s.id} className="card flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl leading-snug">{s.title}</h2>
                <Toggle checked={s.enabled} onChange={(v) => { void serviceService.update(s.id, { enabled: v }); notify(v ? 'Service enabled' : 'Service disabled'); }} label={`${s.title} enabled`} />
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
              <p className="mt-4 text-sm text-muted">{s.durationMin} min · <span className="font-display text-lg text-burgundy">{formatINR(s.price)}</span>{!s.enabled && <span className="ml-2 rounded-full bg-stone-200 px-2 py-0.5 text-xs">Hidden</span>}</p>
              <div className="mt-4 flex gap-2 border-t border-burgundy/10 pt-4">
                <Button size="sm" variant="secondary" onClick={() => setEditing(s)}><Pencil size={14} />Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleting(s)}><Trash2 size={14} />Delete</Button>
              </div>
            </article>
          ))}
        </div>
      )}
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add service' : 'Edit service'}>
        {editing && <ServiceForm service={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
      </Modal>
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger title="Delete this service?" message={`"${deleting?.title ?? ''}" will be removed. Existing bookings keep their details. To hide it without deleting, switch it off instead.`} confirmLabel="Delete service" onConfirm={() => { if (deleting) { void serviceService.remove(deleting.id); notify('Service deleted'); } }} />
    </>
  );
}
