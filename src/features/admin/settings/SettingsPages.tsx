import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { SelectField, TextArea, TextField, Toggle } from '@/components/ui/Field';
import { useToast } from '@/hooks/useToast';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { SITE } from '@/config/site';
import { PageHeader } from '../shared';

export function ProfilePage() {
  const { email } = useAdminAuth();
  const { notify } = useToast();
  const [form, setForm] = useState({ name: 'Gayatri', email: email ?? '', phone: SITE.contact.phone, bio: 'Sample bio. Replace with Gayatri\'s own words.' });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  return (
    <>
      <PageHeader title="Profile" text="Your details as they appear to clients." />
      <form className="card max-w-2xl space-y-4 p-6" onSubmit={(e) => { e.preventDefault(); notify('Profile saved (demo only)'); }}>
        <TextField label="Display name" value={form.name} onChange={set('name')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Email" type="email" value={form.email} onChange={set('email')} />
          <TextField label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
        </div>
        <TextArea label="Short bio" value={form.bio} onChange={set('bio')} />
        <Button type="submit">Save profile</Button>
      </form>
    </>
  );
}

export function WebsiteSettingsPage() {
  const { notify } = useToast();
  const [s, setS] = useState({ accepting: true, instagram: 'https://instagram.com/', contactEmail: SITE.contact.email, defaultLang: 'en', notice: '' });
  return (
    <>
      <PageHeader title="Website settings" text="Controls for the public website. Demo only: values are not stored." />
      <form className="card max-w-2xl space-y-5 p-6" onSubmit={(e) => { e.preventDefault(); notify('Website settings saved (demo only)'); }}>
        <label className="flex items-center justify-between gap-4 rounded-xl bg-cream/60 px-4 py-3 text-sm"><span>Accept new booking requests</span><Toggle checked={s.accepting} onChange={(v) => setS({ ...s, accepting: v })} label="Accept bookings" /></label>
        <TextField label="Contact email shown on website" type="email" value={s.contactEmail} onChange={(e) => setS({ ...s, contactEmail: e.target.value })} />
        <TextField label="Instagram link" value={s.instagram} onChange={(e) => setS({ ...s, instagram: e.target.value })} />
        <SelectField label="Default language for new visitors" value={s.defaultLang} onChange={(e) => setS({ ...s, defaultLang: e.target.value })}>
          <option value="en">English</option><option value="mr">Marathi</option><option value="hi">Hindi</option>
        </SelectField>
        <TextArea label="Announcement banner" optional="Optional" value={s.notice} onChange={(e) => setS({ ...s, notice: e.target.value })} />
        <Button type="submit">Save settings</Button>
      </form>
    </>
  );
}
