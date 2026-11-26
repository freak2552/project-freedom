'use client';

import { Check, ChevronDown, ChevronUp, Trash2, X } from 'lucide-react';
import { formatDay } from '@/lib/journey-dates';
import { GLASS_PANEL, INPUT_CLASS, PILL_BUTTON, typeConfig, type Journey } from './journey-types';

type JourneyCardProps = {
  journey: Journey;
  expanded: boolean;
  entryInput: string;
  onToggle: () => void;
  onToggleDone: () => void;
  onDelete: () => void;
  onInputChange: (value: string) => void;
  onAddEntry: () => void;
  onDeleteEntry: (entryId: string) => void;
};

// One journey. The header shows the name and dates; click it to open the description, log and timeline.
// Only Target journeys have the done button.
export function JourneyCard({
  journey,
  expanded,
  entryInput,
  onToggle,
  onToggleDone,
  onDelete,
  onInputChange,
  onAddEntry,
  onDeleteEntry,
}: JourneyCardProps) {
  const config = typeConfig(journey.type);
  const Icon = config.icon;
  const isTarget = journey.type === 'target';
  const done = !!journey.completedAt;
  const start = new Date(journey.startDate);
  const end = journey.targetEndDate ? new Date(journey.targetEndDate) : null;
  const entries = [...journey.entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <article className={`${GLASS_PANEL} overflow-hidden`}>
      <div
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
        className="flex cursor-pointer items-center gap-2.5 p-3 md:gap-4 md:p-5"
      >
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-md md:h-14 md:w-14 ${config.iconBg}`}
        >
          <Icon className="h-4 w-4 md:h-7 md:w-7" strokeWidth={2.5} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
            <h3
              className={`truncate text-sm font-black uppercase tracking-tight text-sky-950 md:text-lg dark:text-white ${
                done ? 'line-through decoration-2' : ''
              }`}
            >
              {journey.name}
            </h3>
            {done && (
              <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white md:px-2 md:text-[10px]">
                Done
              </span>
            )}
          </div>
          <p className="truncate text-[11px] font-semibold text-sky-900/75 md:text-xs dark:text-slate-300">
            {config.label} · {formatDay(start)}
            {end ? ` → ${formatDay(end)}` : ''}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
          {isTarget && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleDone();
              }}
              aria-pressed={done}
              aria-label={done ? `Mark ${journey.name} as not done` : `Mark ${journey.name} as done`}
              title={done ? 'Mark as not done' : 'Mark as done'}
              className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/80 shadow-md transition hover:scale-105 active:scale-95 md:h-10 md:w-10 ${
                done ? 'bg-emerald-500 text-white' : 'bg-white/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Check className="h-4 w-4 md:h-5 md:w-5" strokeWidth={3} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            aria-label={`Delete ${journey.name}`}
            title="Delete journey"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/80 text-slate-700 shadow-md transition hover:scale-105 hover:bg-rose-100 hover:text-rose-600 active:scale-95 md:h-10 md:w-10 dark:bg-slate-800 dark:text-slate-200"
          >
            <Trash2 className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
          </button>
          <span className="flex h-6 w-6 items-center justify-center text-sky-950 md:h-8 md:w-8 dark:text-white" aria-hidden="true">
            {expanded ? <ChevronUp className="h-4 w-4 md:h-5 md:w-5" strokeWidth={3} /> : <ChevronDown className="h-4 w-4 md:h-5 md:w-5" strokeWidth={3} />}
          </span>
        </div>
      </div>

      {expanded && (
        <div className="space-y-3 border-t border-white/60 bg-white/50 p-3 md:space-y-5 md:p-5 dark:border-white/10 dark:bg-slate-950/40">
          {journey.note && (
            <p className="rounded-xl bg-white/75 px-3 py-2 text-xs font-semibold text-slate-800 md:text-sm dark:bg-slate-800 dark:text-slate-100">
              {journey.note}
            </p>
          )}
          <p className="rounded-xl bg-white/75 px-3 py-2 text-xs font-semibold leading-relaxed text-slate-800 md:p-4 md:text-sm dark:bg-slate-800 dark:text-slate-100">
            {journey.description}
          </p>

          <div className="flex gap-2 md:gap-3">
            <input
              type="text"
              value={entryInput}
              maxLength={1000}
              placeholder="What happened today?"
              aria-label={`New entry for ${journey.name}`}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onAddEntry();
              }}
              className={INPUT_CLASS}
            />
            <button type="button" onClick={onAddEntry} disabled={!entryInput.trim()} className={`${PILL_BUTTON} shrink-0`}>
              Log
            </button>
          </div>

          {entries.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-white/80 py-4 text-center md:py-6 dark:border-slate-700">
              <p className="text-xs font-bold text-sky-900/60 md:text-sm dark:text-slate-400">The canvas is blank! Add your first entry.</p>
            </div>
          ) : (
            <ol className="relative ml-2 space-y-3 border-l-4 border-white/80 pl-4 md:ml-4 md:space-y-6 md:pl-7 dark:border-slate-700">
              {entries.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-2.5 h-3 w-3 rounded-full border-2 border-white md:-left-[37px] md:top-3 md:h-4 md:w-4 ${config.chip}`}
                  />
                  <div className="rounded-xl border border-white/80 bg-white/85 p-2.5 text-slate-900 shadow-md md:rounded-2xl md:p-4 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    <div className="mb-1 flex items-start justify-between gap-2 md:mb-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-sky-900/70 md:text-[11px] dark:text-slate-400">
                        {new Date(entry.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label="Delete entry"
                        title="Delete entry"
                        className="rounded-md p-0.5 text-slate-500 hover:bg-rose-100 hover:text-rose-600 md:p-1 dark:hover:bg-rose-950/40"
                      >
                        <X className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="whitespace-pre-wrap text-xs font-semibold leading-relaxed md:text-sm">{entry.content}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </article>
  );
}
