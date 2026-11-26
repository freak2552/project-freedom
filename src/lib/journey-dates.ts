// Journey date helpers, shared by the API routes and the browser.
// A journey date is a calendar day. It is stored at UTC midnight and read back with UTC
// getters, so the same day shows everywhere and time zones never shift it.

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;

const pad = (n: number) => String(n).padStart(2, '0');

// Today's calendar day in the browser's local time, as YYYY-MM-DD.
export function localDayKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// Turns YYYY-MM-DD into UTC midnight. Returns null for anything that is not a real calendar day.
export function parseDayKey(key: string): Date | null {
  if (!DAY_KEY.test(key)) return null;
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return date;
}

// The calendar day a stored date falls on, as YYYY-MM-DD.
export function utcDayKey(date: Date): string {
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

// Moves a YYYY-MM-DD key forward or back by a number of days.
export function addDays(key: string, days: number): string {
  const date = parseDayKey(key);
  if (!date) return key;
  date.setUTCDate(date.getUTCDate() + days);
  return utcDayKey(date);
}

// "18 Nov 2026"
export function formatDay(date: Date): string {
  return `${pad(date.getUTCDate())} ${SHORT_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

type DescriptionInput = {
  type: string;
  startDate: Date;
  targetEndDate: Date | null;
  completedAt: Date | null;
};

// The one-line description built from the dates. Target journeys say when they were planned to finish
// and when they actually finished. Other types only say when they started.
export function buildDescription({ type, startDate, targetEndDate, completedAt }: DescriptionInput): string {
  const start = formatDay(startDate);
  if (type !== 'target') return `You started it on ${start}.`;

  const end = targetEndDate ? formatDay(targetEndDate) : 'a date not set';
  if (!completedAt) return `You started it on ${start} and target to finish by ${end}, but it is not finished yet.`;
  return `You started it on ${start} and target to finish by ${end}, but finished on ${formatDay(completedAt)}.`;
}

// The shape of a journey as stored. Older journeys have no note, start date or completion fields.
export type JourneyLike = {
  _id: unknown;
  name: string;
  note?: string;
  description?: string;
  type: string;
  startDate?: Date | null;
  targetEndDate?: Date | null;
  completedAt?: Date | null;
  createdAt?: Date;
  entries?: { _id: unknown; date: Date; content: string }[];
};

// Shapes a stored journey for the browser. For older journeys, the description was the user's note
// and the start date is the day they were created.
export function toJourneyDto(j: JourneyLike) {
  const note = j.note ?? j.description ?? '';
  const startDate = new Date(j.startDate ?? j.createdAt ?? new Date());
  const targetEndDate = j.targetEndDate ? new Date(j.targetEndDate) : null;
  const completedAt = j.completedAt ? new Date(j.completedAt) : null;
  return {
    id: String(j._id),
    name: j.name,
    note,
    description: buildDescription({ type: j.type, startDate, targetEndDate, completedAt }),
    type: j.type,
    startDate: startDate.toISOString(),
    targetEndDate: targetEndDate ? targetEndDate.toISOString() : null,
    completedAt: completedAt ? completedAt.toISOString() : null,
    entries: (j.entries ?? []).map((e) => ({
      id: String(e._id),
      date: new Date(e.date).toISOString(),
      content: e.content,
    })),
  };
}
