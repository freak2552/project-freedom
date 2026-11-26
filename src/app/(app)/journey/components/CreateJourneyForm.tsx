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
    <section className={`${GLASS_PANEL} p-3 sm:p-6`}>
      <div className="mb-3 flex items-center justify-between gap-3 md:mb-5">
        <h2 className="flex items-center gap-1.5 text-sm font-black uppercase tracking-tight text-sky-950 md:gap-2 md:text-lg dark:text-white">
          <MapIcon className="h-4 w-4 text-rose-500 md:h-7 md:w-7" strokeWidth={2.5} aria-hidden="true" />
          Start a New Adventure!
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close create form"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/70 text-slate-700 transition hover:scale-105 md:h-9 md:w-9 dark:bg-slate-800 dark:text-slate-200"
        >
          <X className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-3 md:gap-4">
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
          className={INPUT_CLASS}
        />

        <div>
          <p className="mb-1.5 text-[10px] font-black uppercase tracking-wider text-sky-950/80 md:mb-2 md:text-xs dark:text-sky-100">
            Type
          </p>
          <div role="radiogroup" aria-label="Journey type" className="flex flex-wrap gap-2 md:gap-3">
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
                  className="flex flex-col items-center gap-0.5 md:gap-1"
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all md:h-12 md:w-12 ${
                      selected
                        ? `${t.chip} scale-110 border-white text-white shadow-lg`
                        : `${t.iconBg} border-white/70 hover:scale-105`
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 md:h-5 md:w-5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span
                    className={`text-[10px] font-bold md:text-[11px] ${selected ? 'text-sky-950 dark:text-white' : 'text-sky-900/70 dark:text-slate-300'}`}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {isTarget && (
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
            <label className="flex flex-col gap-1 text-[10px] font-black uppercase tracking-wider text-sky-950 md:text-xs dark:text-sky-100">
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
            <label className="flex flex-col gap-1 text-[10px] font-black uppercase tracking-wider text-sky-950 md:text-xs dark:text-sky-100">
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
