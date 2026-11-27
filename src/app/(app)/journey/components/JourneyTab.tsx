'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Filter, Plus, Search, X } from 'lucide-react';
import { localDayKey, MONTH_NAMES } from '@/lib/journey-dates';
import { CreateJourneyForm } from './CreateJourneyForm';
import { JourneyCard } from './JourneyCard';
import {
  GLASS_PANEL,
  ICON_BUTTON,
  INPUT_CLASS,
  JOURNEY_TYPES,
  typeConfig,
  type Journey,
  type JourneyEntry,
  type JourneyType,
  type NewJourney,
} from './journey-types';

// Small JSON helper: throws with the server's message when a request fails.
async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? 'Something went wrong');
  return data as T;
}

type TypeFilter = JourneyType | 'all';

export default function JourneyTab() {
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [entryInputs, setEntryInputs] = useState<Record<string, string>>({});
  const [showUI, setShowUI] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const [showCreate, setShowCreate] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState('');
  const [filterMonth, setFilterMonth] = useState<string>('all'); // '0'..'11' or 'all'
  const [filterYear, setFilterYear] = useState<string>('all');
  const [filterType, setFilterType] = useState<TypeFilter>('all');

  const showError = useCallback((err: unknown) => {
    setNotice(err instanceof Error ? err.message : 'Something went wrong');
  }, []);

  // Auto-clear the notice.
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(t);
  }, [notice]);

  // Load journeys once.
  useEffect(() => {
    api<{ journeys: Journey[] }>('/api/journeys')
      .then((d) => setJourneys(d.journeys))
      .catch(showError);
  }, [showError]);

  // Years offered in the filter: this year plus every year a journey starts in.
  const years = useMemo(() => {
    const set = new Set<number>([new Date().getFullYear()]);
    journeys.forEach((j) => set.add(new Date(j.startDate).getUTCFullYear()));
    return [...set].sort((a, b) => b - a);
  }, [journeys]);

  // Journeys after search and filters. Month and year use each journey's start date.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return journeys.filter((j) => {
      const start = new Date(j.startDate);
      if (filterType !== 'all' && j.type !== filterType) return false;
      if (filterYear !== 'all' && start.getUTCFullYear() !== Number(filterYear)) return false;
      if (filterMonth !== 'all' && start.getUTCMonth() !== Number(filterMonth)) return false;
      if (q && !`${j.name} ${j.note} ${typeConfig(j.type).label}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [journeys, query, filterType, filterYear, filterMonth]);

  const activeFilterCount = [filterType !== 'all', filterYear !== 'all', filterMonth !== 'all'].filter(Boolean).length;

  function clearFilters() {
    setFilterType('all');
    setFilterYear('all');
    setFilterMonth('all');
  }

  async function createJourney(input: NewJourney): Promise<boolean> {
    try {
      const d = await api<{ journey: Journey }>('/api/journeys', { method: 'POST', body: JSON.stringify(input) });
      setJourneys((prev) => [d.journey, ...prev]);
      setExpanded((prev) => ({ ...prev, [d.journey.id]: true }));
      return true;
    } catch (err) {
      showError(err);
      return false;
    }
  }

  // Marks a journey done (or undoes it). The browser sends its own calendar day as the actual end date.
  async function toggleDone(journey: Journey) {
    try {
      const d = await api<{ journey: Journey }>(`/api/journeys/${journey.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ completed: !journey.completedAt, completedOn: localDayKey() }),
      });
      setJourneys((prev) => prev.map((j) => (j.id === journey.id ? d.journey : j)));
    } catch (err) {
      showError(err);
    }
  }

  async function deleteJourney(id: string) {
    if (!window.confirm('Delete this entire journey and all its entries?')) return;
    try {
      await api<{ ok: boolean }>(`/api/journeys/${id}`, { method: 'DELETE' });
      setJourneys((prev) => prev.filter((j) => j.id !== id));
    } catch (err) {
      showError(err);
    }
  }

  async function addEntry(journeyId: string) {
    const content = (entryInputs[journeyId] ?? '').trim();
    if (!content) return;
    try {
      const d = await api<{ entry: JourneyEntry }>(`/api/journeys/${journeyId}/entries`, {
        method: 'POST',
        body: JSON.stringify({ content }),
      });
      setJourneys((prev) =>
        prev.map((j) => (j.id === journeyId ? { ...j, entries: [...j.entries, d.entry] } : j)),
      );
      setEntryInputs((prev) => ({ ...prev, [journeyId]: '' }));
    } catch (err) {
      showError(err);
    }
  }

  async function deleteEntry(journeyId: string, entryId: string) {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api<{ ok: boolean }>(`/api/journeys/${journeyId}/entries/${entryId}`, { method: 'DELETE' });
      setJourneys((prev) =>
        prev.map((j) =>
          j.id === journeyId ? { ...j, entries: j.entries.filter((e) => e.id !== entryId) } : j,
        ),
      );
    } catch (err) {
      showError(err);
    }
  }

  return (
    <div className="relative flex min-h-0 flex-1 select-none overflow-hidden text-slate-900 dark:bg-slate-900 dark:text-white">
      {/* Background image: light mode only. Dark mode keeps the plain theme. */}
      <img
        src="/journey.png"
        alt=""
        className="fixed inset-0 z-0 hidden h-full w-full object-cover dark:hidden md:block"
      />
      <img
        src="/journey-mobile.png"
        alt=""
        className="fixed inset-0 z-0 block h-full w-full object-cover dark:hidden md:hidden"
      />

      {/* Eye toggle: always visible, so the background can be seen */}
      <div className="fixed right-3 top-3 z-30">
        <button
          type="button"
          aria-label={showUI ? 'Hide interface' : 'Show interface'}
          title={showUI ? 'Hide interface' : 'Show interface'}
          onClick={() => setShowUI((v) => !v)}
          className={`${ICON_BUTTON} ${showUI ? '' : 'bg-amber-300 text-slate-900'}`}
        >
          {showUI ? <Eye className="h-5 w-5" strokeWidth={2.5} /> : <EyeOff className="h-5 w-5" strokeWidth={2.5} />}
        </button>
      </div>

      {showUI && (
        <div className="relative z-10 h-full w-full overflow-y-auto bg-black/5 p-4 md:p-8 dark:bg-black/30">
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Top bar: search, filter, create. Right padding keeps clear of the eye button. */}
            <header className="flex items-center gap-2 pr-14">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search journeys</span>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  placeholder="Search journeys"
                  onChange={(e) => setQuery(e.target.value)}
                  className={`${INPUT_CLASS} rounded-full py-2.5 pl-11`}
                />
              </label>

              <button
                type="button"
                aria-pressed={showFilters}
                aria-label="Filter journeys"
                title="Filter"
                onClick={() => setShowFilters((v) => !v)}
                className={`${ICON_BUTTON} ${showFilters || activeFilterCount > 0 ? 'bg-amber-300 text-slate-900' : ''}`}
              >
                <Filter className="h-5 w-5" strokeWidth={2.5} />
                {activeFilterCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-expanded={showCreate}
                aria-label={showCreate ? 'Close create form' : 'Create journey'}
                title={showCreate ? 'Close' : 'Create journey'}
                onClick={() => setShowCreate((v) => !v)}
                className={`${ICON_BUTTON} bg-rose-500 text-white`}
              >
                {showCreate ? <X className="h-5 w-5" strokeWidth={2.5} /> : <Plus className="h-5 w-5" strokeWidth={2.5} />}
              </button>
            </header>

            {showFilters && (
              <section className={`${GLASS_PANEL} space-y-4 p-5`}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-xs font-black uppercase tracking-wider text-sky-950 dark:text-sky-100">
                    Month
                    <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)} className={INPUT_CLASS}>
                      <option value="all">All months</option>
                      {MONTH_NAMES.map((name, i) => (
                        <option key={name} value={String(i)}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-black uppercase tracking-wider text-sky-950 dark:text-sky-100">
                    Year
                    <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)} className={INPUT_CLASS}>
                      <option value="all">All years</option>
                      {years.map((y) => (
                        <option key={y} value={String(y)}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-wider text-sky-950 dark:text-sky-100">Type</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={filterType === 'all'}
                      onClick={() => setFilterType('all')}
                      className={`rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-wide transition ${
                        filterType === 'all'
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-white/70 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      All
                    </button>
                    {JOURNEY_TYPES.map((t) => {
                      const selected = filterType === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setFilterType(t.id)}
                          className={`rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-wide transition ${
                            selected ? `${t.chip} text-white` : 'bg-white/70 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm font-bold text-sky-950 dark:text-slate-200">
                  <span>
                    Showing {visible.length} of {journeys.length}
                  </span>
                  <button
                    type="button"
                    onClick={clearFilters}
                    disabled={activeFilterCount === 0}
                    className="text-rose-600 underline disabled:no-underline disabled:opacity-40 dark:text-rose-300"
                  >
                    Clear filters
                  </button>
                </div>
              </section>
            )}

            {showCreate && <CreateJourneyForm onCreate={createJourney} onClose={() => setShowCreate(false)} />}

            <div className="space-y-5">
              {journeys.length === 0 && (
                <div className={`${GLASS_PANEL} py-12 text-center`}>
                  <p className="text-xl font-black uppercase tracking-widest text-sky-900/50 dark:text-slate-500">
                    No Adventures Yet
                  </p>
                  <p className="mt-2 text-sm font-semibold text-sky-900/60 dark:text-slate-400">Tap + to start one.</p>
                </div>
              )}

              {journeys.length > 0 && visible.length === 0 && (
                <div className={`${GLASS_PANEL} py-10 text-center`}>
                  <p className="text-sm font-black uppercase tracking-wider text-sky-900/60 dark:text-slate-400">
                    No journeys match these filters
                  </p>
                </div>
              )}

              {visible.map((journey) => (
                <JourneyCard
                  key={journey.id}
                  journey={journey}
                  expanded={!!expanded[journey.id]}
                  entryInput={entryInputs[journey.id] ?? ''}
                  onToggle={() => setExpanded((prev) => ({ ...prev, [journey.id]: !prev[journey.id] }))}
                  onToggleDone={() => toggleDone(journey)}
                  onDelete={() => deleteJourney(journey.id)}
                  onInputChange={(value) => setEntryInputs((prev) => ({ ...prev, [journey.id]: value }))}
                  onAddEntry={() => addEntry(journey.id)}
                  onDeleteEntry={(entryId) => deleteEntry(journey.id, entryId)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {notice && (
        <p
          role="status"
          className="absolute left-1/2 top-4 z-[120] max-w-[90%] -translate-x-1/2 rounded-full bg-rose-500 px-4 py-2 text-center text-xs font-black text-white shadow-lg"
        >
          {notice}
        </p>
      )}
    </div>
  );
}
