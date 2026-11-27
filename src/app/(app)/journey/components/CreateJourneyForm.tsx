'use client';

import { useState } from 'react';
import { Map as MapIcon, X } from 'lucide-react';
import { addDays, localDayKey } from '@/lib/journey-dates';
import {
  GLASS_PANEL,
  INPUT_CLASS,
  JOURNEY_TYPES,
  PILL_BUTTON,
  type JourneyType,
  type NewJourney,
} from './journey-types';

type CreateJourneyFormProps = {
  onCreate: (input: NewJourney) => Promise<boolean>;
  onClose: () => void;
};

// Opened from the + button. Start and end dates appear only for the Target type.
export function CreateJourneyForm({ onCreate, onClose }: CreateJourneyFormProps) {
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [type, setType] = useState<JourneyType>('general');
  const [startDate, setStartDate] = useState(() => localDayKey());
  const [endDate, setEndDate] = useState(() => addDays(localDayKey(), 30));
  const [busy, setBusy] = useState(false);
  const isTarget = type === 'target';

  async function submit() {
    const trimmed = name.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    const ok = await onCreate({
      name: trimmed,
      note: note.trim(),
      type,
      startDate: isTarget ? startDate : localDayKey(),
      endDate: isTarget ? endDate : undefined,
    });
    setBusy(false);
    if (ok) onClose();
  }

  return (
    <section className={`${GLASS_PANEL} p-5 sm:p-6`}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-black uppercase tracking-tight text-sky-950 dark:text-white">
          <MapIcon className="h-7 w-7 text-rose-500" strokeWidth={2.5} aria-hidden="true" />
          Start a New Adventure!
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close create form"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-slate-700 transition hover:scale-105 dark:bg-slate-800 dark:text-slate-200"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          value={name}
          maxLength={60}
          placeholder="Journey name (e.g., React Mastery)"
          aria-label="Journey name"
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
          }}
          className={INPUT_CLASS}
        />
        <input
          type="text"
          value={note}
          maxLength={200}
          placeholder="What's the quest about? (optional)"
          aria-label="Journey note"
          onChange={(e) => setNote(e.target.value)}
          className={`${INPUT_CLASS} text-sm`}
        />

        <div>
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-sky-950/80 dark:text-sky-100">Type</p>
          <div role="radiogroup" aria-label="Journey type" className="flex flex-wrap gap-3">
            {JOURNEY_TYPES.map((t) => {
              const Icon = t.icon;
              const selected = type === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setType(t.id)}
                  className="flex flex-col items-center gap-1"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all ${
                      selected
                        ? `${t.chip} scale-110 border-white text-white shadow-lg`
                        : `${t.iconBg} border-white/70 hover:scale-105`
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span
                    className={`text-[11px] font-bold ${selected ? 'text-sky-950 dark:text-white' : 'text-sky-900/70 dark:text-slate-300'}`}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {isTarget && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs font-black uppercase tracking-wider text-sky-950 dark:text-sky-100">
              Start date
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (endDate < e.target.value) setEndDate(e.target.value);
                }}
                className={INPUT_CLASS}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-black uppercase tracking-wider text-sky-950 dark:text-sky-100">
              End date
              <input
                type="date"
                value={endDate}
                min={startDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={INPUT_CLASS}
              />
            </label>
          </div>
        )}

        <div className="flex justify-end">
          <button type="button" onClick={submit} disabled={busy || !name.trim()} className={PILL_BUTTON}>
            {busy ? 'Creating…' : 'Create!'}
          </button>
        </div>
      </div>
    </section>
  );
}
