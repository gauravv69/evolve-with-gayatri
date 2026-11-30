import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SelectField, TextField, Toggle } from '@/components/ui/Field';
import { useAvailability } from '@/hooks/useData';
import { useToast } from '@/hooks/useToast';
import { availabilityService } from '@/services/availabilityService';
import { formatDate, formatTime, toISODate } from '@/lib/utils/format';
import type { Availability } from '@/types';
import { PageHeader } from '../shared';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const todayISO = () => toISODate(new Date());

export default function AvailabilityPage() {
  const live = useAvailability();
  const { notify } = useToast();
  // Weekly hours and general settings are edited in a draft and saved together.
  const [draft, setDraft] = useState<Availability>(live);
  const [custom, setCustom] = useState({ date: todayISO(), start: '10:00', end: '13:00', online: true, offline: true });
  const [block, setBlock] = useState({ date: todayISO(), reason: '' });
  const [error, setError] = useState('');

  const save = async () => {
    for (const [i, d] of Object.entries(draft.weekly)) {
      if (d.enabled && d.start >= d.end) { setError(`${DAYS[Number(i)]}: end time must be after start time.`); return; }
    }
    if (draft.lunchStart >= draft.lunchEnd) { setError('Lunch break end must be after its start.'); return; }
    setError('');
    await availabilityService.save({ ...live, weekly: draft.weekly, sessionDurationMin: draft.sessionDurationMin, breakDurationMin: draft.breakDurationMin, lunchStart: draft.lunchStart, lunchEnd: draft.lunchEnd, online: draft.online, offline: draft.offline });
    notify('Availability saved');
  };

  const setDay = (i: number, patch: Partial<Availability['weekly'][number]>) => setDraft((d) => ({ ...d, weekly: { ...d.weekly, [i]: { ...d.weekly[i], ...patch } } }));
  const num = (v: string, fallback: number) => (Number.isFinite(Number(v)) && v !== '' ? Math.max(0, Number(v)) : fallback);

  return (
    <>
      <PageHeader title="Availability" text="Set when clients can book. Changes apply to the booking page straight away once saved."
        actions={<Button onClick={save}>Save changes</Button>} />
      {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section className="card p-6">
          <h2 className="text-xl">Weekly working days</h2>
          <ul className="mt-4 divide-y divide-burgundy/10">
            {DAYS.map((name, i) => {
              const d = draft.weekly[i];
              return (
                <li key={name} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                  <div className="flex w-36 items-center gap-3"><Toggle checked={d.enabled} onChange={(v) => setDay(i, { enabled: v })} label={`${name} working`} /><span className="text-sm font-medium">{name}</span></div>
                  {d.enabled ? (
                    <div className="flex items-center gap-2 text-sm">
                      <input aria-label={`${name} start`} type="time" value={d.start} onChange={(e) => setDay(i, { start: e.target.value })} className="field-input !w-auto !py-2" />
                      <span className="text-muted">to</span>
                      <input aria-label={`${name} end`} type="time" value={d.end} onChange={(e) => setDay(i, { end: e.target.value })} className="field-input !w-auto !py-2" />
                    </div>
                  ) : <span className="text-sm text-muted">Day off</span>}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-xl">Sessions</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <SelectField label="Session length" value={draft.sessionDurationMin} onChange={(e) => setDraft({ ...draft, sessionDurationMin: Number(e.target.value) })}>
                {[30, 45, 60, 75, 90].map((m) => <option key={m} value={m}>{m} min</option>)}
              </SelectField>
              <TextField label="Break between sessions (min)" type="number" min={0} step={5} value={draft.breakDurationMin} onChange={(e) => setDraft({ ...draft, breakDurationMin: num(e.target.value, 0) })} />
              <TextField label="Lunch break starts" type="time" value={draft.lunchStart} onChange={(e) => setDraft({ ...draft, lunchStart: e.target.value })} />
              <TextField label="Lunch break ends" type="time" value={draft.lunchEnd} onChange={(e) => setDraft({ ...draft, lunchEnd: e.target.value })} />
            </div>
            <div className="mt-5 space-y-3 border-t border-burgundy/10 pt-4">
              <label className="flex items-center justify-between gap-3 text-sm"><span>Accept online sessions</span><Toggle checked={draft.online} onChange={(v) => setDraft({ ...draft, online: v })} label="Online sessions" /></label>
              <label className="flex items-center justify-between gap-3 text-sm"><span>Accept offline sessions</span><Toggle checked={draft.offline} onChange={(v) => setDraft({ ...draft, offline: v })} label="Offline sessions" /></label>
            </div>
          </section>
        </div>

        <section className="card p-6">
          <h2 className="text-xl">Custom availability</h2>
          <p className="mt-1 text-sm text-muted">Open extra hours on a specific date, such as a Sunday.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <TextField label="Date" type="date" min={todayISO()} value={custom.date} onChange={(e) => setCustom({ ...custom, date: e.target.value })} />
            <TextField label="From" type="time" value={custom.start} onChange={(e) => setCustom({ ...custom, start: e.target.value })} />
            <TextField label="To" type="time" value={custom.end} onChange={(e) => setCustom({ ...custom, end: e.target.value })} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-5 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" checked={custom.online} onChange={(e) => setCustom({ ...custom, online: e.target.checked })} className="accent-burgundy" />Online</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={custom.offline} onChange={(e) => setCustom({ ...custom, offline: e.target.checked })} className="accent-burgundy" />Offline</label>
            <Button size="sm" onClick={() => {
              if (!custom.date || custom.start >= custom.end || (!custom.online && !custom.offline)) { notify('Pick a date, a valid time range and at least one session type.', 'error'); return; }
              availabilityService.addCustom(custom); notify('Custom hours added');
            }}><Plus size={15} />Add hours</Button>
          </div>
          <ul className="mt-5 divide-y divide-burgundy/10">
            {live.custom.length === 0 && <li className="py-3 text-sm text-muted">No custom hours yet.</li>}
            {live.custom.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span>{formatDate(c.date)} · {formatTime(c.start)} to {formatTime(c.end)} · {[c.online && 'Online', c.offline && 'Offline'].filter(Boolean).join(' + ')}</span>
                <button onClick={() => availabilityService.removeCustom(c.id)} aria-label="Remove custom hours" className="rounded-full p-2 text-muted hover:bg-red-50 hover:text-red-700"><Trash2 size={16} /></button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="text-xl">Blocked dates</h2>
          <p className="mt-1 text-sm text-muted">Clients cannot book on these dates.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
            <TextField label="Date" type="date" min={todayISO()} value={block.date} onChange={(e) => setBlock({ ...block, date: e.target.value })} />
            <TextField label="Reason" placeholder="Optional" value={block.reason} onChange={(e) => setBlock({ ...block, reason: e.target.value })} />
            <Button size="md" onClick={() => {
              if (!block.date) return;
              if (live.blocked.some((b) => b.date === block.date)) { notify('That date is already blocked.', 'error'); return; }
              availabilityService.addBlocked(block.date, block.reason.trim()); setBlock({ ...block, reason: '' }); notify('Date blocked');
            }}>Block date</Button>
          </div>
          <ul className="mt-5 divide-y divide-burgundy/10">
            {live.blocked.length === 0 && <li className="py-3 text-sm text-muted">No blocked dates.</li>}
            {[...live.blocked].sort((a, b) => a.date.localeCompare(b.date)).map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span>{formatDate(b.date)}{b.reason && <span className="text-muted"> · {b.reason}</span>}</span>
                <button onClick={() => availabilityService.removeBlocked(b.id)} aria-label={`Unblock ${b.date}`} className="rounded-full p-2 text-muted hover:bg-red-50 hover:text-red-700"><Trash2 size={16} /></button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
