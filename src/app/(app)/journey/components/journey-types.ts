import { BookOpen, Compass, Heart, RotateCcw, Target, Zap, type LucideIcon } from 'lucide-react';

export type JourneyType = 'general' | 'study' | 'life' | 'habit' | 'health' | 'target';

export type JourneyEntry = { id: string; date: string; content: string };

export type Journey = {
  id: string;
  name: string;
  note: string;
  description: string;
  type: JourneyType;
  startDate: string; // ISO timestamp of the start day
  targetEndDate: string | null; // Target journeys only
  completedAt: string | null; // set when marked done
  entries: JourneyEntry[];
};

export type NewJourney = {
  name: string;
  note: string;
  type: JourneyType;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD, Target only
};

// Full class names so Tailwind picks them up.
export const JOURNEY_TYPES: {
  id: JourneyType;
  label: string;
  icon: LucideIcon;
  chip: string; // solid color for selected states and timeline dots
  iconBg: string; // circle behind the type icon
}[] = [
  { id: 'general', label: 'General', icon: Compass, chip: 'bg-sky-400', iconBg: 'bg-sky-200 text-sky-800 dark:bg-sky-900 dark:text-sky-200' },
  { id: 'study', label: 'Study', icon: BookOpen, chip: 'bg-amber-400', iconBg: 'bg-amber-200 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
  { id: 'life', label: 'Life', icon: Zap, chip: 'bg-fuchsia-400', iconBg: 'bg-fuchsia-200 text-fuchsia-800 dark:bg-fuchsia-900 dark:text-fuchsia-200' },
  { id: 'habit', label: 'Habit', icon: RotateCcw, chip: 'bg-violet-400', iconBg: 'bg-violet-200 text-violet-800 dark:bg-violet-900 dark:text-violet-200' },
  { id: 'health', label: 'Health', icon: Heart, chip: 'bg-emerald-400', iconBg: 'bg-emerald-200 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' },
  { id: 'target', label: 'Target', icon: Target, chip: 'bg-rose-500', iconBg: 'bg-rose-200 text-rose-700 dark:bg-rose-900 dark:text-rose-200' },
];

export function typeConfig(id: JourneyType) {
  return JOURNEY_TYPES.find((t) => t.id === id) ?? JOURNEY_TYPES[0];
}

// Frosted sky-blue panel with a soft white edge, matching the reference design.
export const GLASS_PANEL =
  'rounded-2xl border border-white/70 bg-sky-100/60 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.45)] backdrop-blur-xl md:rounded-[28px] dark:border-white/10 dark:bg-slate-900/70';

export const INPUT_CLASS =
  'w-full rounded-xl border border-white/80 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-900 placeholder-slate-500 shadow-inner outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-300/40 md:rounded-2xl md:px-4 md:py-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400';

// Red-pink call-to-action pill, like the CREATE! button in the reference.
export const PILL_BUTTON =
  'rounded-full bg-gradient-to-r from-rose-500 to-red-500 px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-rose-500/40 transition hover:brightness-110 active:scale-95 disabled:opacity-50 md:px-6 md:py-3 md:text-sm';

// Round icon button for the top bar. Smaller on phones.
export const ICON_BUTTON =
  'relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/75 text-slate-900 shadow-md transition hover:scale-105 active:scale-95 md:h-11 md:w-11 dark:border-slate-700 dark:bg-slate-800 dark:text-white';
