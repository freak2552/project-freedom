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
  // Only Target journeys have a done button. Other types just show the user's own description.
  const isTarget = journey.type === 'target';
  const done = isTarget && !!journey.completedAt;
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
        className="flex cursor-pointer items-center gap-4 p-5"
      >
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full shadow-md ${config.iconBg}`}
        >
          <Icon className="h-7 w-7" strokeWidth={2.5} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`truncate text-lg font-black uppercase tracking-tight text-sky-950 dark:text-white ${
                done ? 'line-through decoration-2' : ''
              }`}
            >
              {journey.name}
            </h3>
            {done && (
              <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                Done
              </span>
            )}
          </div>
          <p className="truncate text-xs font-semibold text-sky-900/75 dark:text-slate-300">
            {config.label} · {formatDay(start)}
            {end ? ` → ${formatDay(end)}` : ''}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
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
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/80 shadow-md transition hover:scale-105 active:scale-95 ${
                done ? 'bg-emerald-500 text-white' : 'bg-white/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/80 text-slate-700 shadow-md transition hover:scale-105 hover:bg-rose-100 hover:text-rose-600 active:scale-95 dark:bg-slate-800 dark:text-slate-200"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-sky-950 dark:text-white" aria-hidden="true">
            {expanded ? <ChevronUp className="h-5 w-5" strokeWidth={3} /> : <ChevronDown className="h-5 w-5" strokeWidth={3} />}
          </span>
        </div>
      </div>

      {expanded && (
        <div className="space-y-5 border-t border-white/60 bg-white/50 p-5 dark:border-white/10 dark:bg-slate-950/40">
          {(isTarget || journey.note) && (
            <div className="space-y-3 rounded-2xl bg-white/75 p-4 text-sm font-semibold leading-relaxed text-slate-800 dark:bg-slate-800 dark:text-slate-100">
              {/* Target: the generated English line about dates, then the user's own words */}
              {isTarget && <p>{journey.description}</p>}
              {journey.note && <p className="whitespace-pre-line">{journey.note}</p>}
            </div>
          )}

          <div className="flex gap-3">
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
            <div className="rounded-3xl border-2 border-dashed border-white/80 py-6 text-center dark:border-slate-700">
              <p className="text-sm font-bold text-sky-900/60 dark:text-slate-400">The canvas is blank! Add your first entry.</p>
            </div>
          ) : (
            <ol className="relative ml-4 space-y-6 border-l-4 border-white/80 pl-7 dark:border-slate-700">
              {entries.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-3 h-4 w-4 rounded-full border-2 border-white ${config.chip}`}
                  />
                  <div className="rounded-2xl border border-white/80 bg-white/85 p-4 text-slate-900 shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <p className="text-[11px] font-black uppercase tracking-widest text-sky-900/70 dark:text-slate-400">
                        {new Date(entry.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label="Delete entry"
                        title="Delete entry"
                        className="rounded-md p-1 text-slate-500 hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-950/40"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="whitespace-pre-wrap text-sm font-semibold leading-relaxed">{entry.content}</p>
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
