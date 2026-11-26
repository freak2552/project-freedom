import {
  CloudRain,
  Crown,
  Flame,
  Footprints,
  Gem,
  Hammer,
  Mountain,
  Sprout,
  Star,
  Sunrise,
  Target,
  type LucideIcon,
} from 'lucide-react';

// Motion used for the small particles on a league card.
export type ParticleKind = 'rise' | 'embers' | 'drift' | 'fall' | 'blink' | 'streak';

// Everything the League card needs to look like one league. Colours are CSS values,
// so gradients work anywhere a colour does.
export type LeagueTheme = {
  icon: LucideIcon; // badge icon, taken from the league's emblem
  card: { background: string; border: string; shadow: string };
  pattern?: { image: string; size: string }; // static background texture
  aura: string; // colour of the breathing centre glow
  sheen: string; // colour of the light sweep
  header: { background: string; text: string }; // "MONTHLY LEAGUE" bar
  title: string; // league name
  subtitle: string; // month label
  disc: { background: string; ring: string; icon: string; glow: string }; // badge
  stat: { background: string; border: string; label: string; value: string; target: string };
  progress: { label: string; track: string; fill: string };
  sparkle: string;
  percent: string; // percentage shown under the collapsed sidebar badge
  particle: { kind: ParticleKind; color: string; count: number } | null;
  spin: { kind: 'rays' | 'orbit'; color: string } | null; // turning ring behind the badge
};

const FAILED: LeagueTheme = {
  icon: CloudRain,
  card: {
    background: 'linear-gradient(160deg,#3f3f46 0%,#27272a 55%,#111113 100%)',
    border: '#52525b',
    shadow: '0 10px 24px -10px rgba(0,0,0,0.75)',
  },
  pattern: {
    image: 'repeating-linear-gradient(115deg, rgba(228,228,231,0.05) 0 1px, transparent 1px 16px)',
    size: 'auto',
  },
  aura: 'rgba(148,163,184,0.16)',
  sheen: 'rgba(212,212,216,0.06)',
  header: { background: 'linear-gradient(90deg,#52525b,#71717a)', text: '#fafafa' },
  title: '#fda4af',
  subtitle: '#a1a1aa',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#71717a 0%,#18181b 78%)',
    ring: '#a1a1aa',
    icon: '#d4d4d8',
    glow: 'rgba(113,113,122,0.5)',
  },
  stat: { background: 'rgba(0,0,0,0.35)', border: '#3f3f46', label: '#a1a1aa', value: '#e4e4e7', target: '#fda4af' },
  progress: { label: '#a1a1aa', track: '#27272a', fill: 'linear-gradient(90deg,#71717a,#a1a1aa)' },
  sparkle: '#a1a1aa',
  percent: '#a1a1aa',
  particle: { kind: 'fall', color: 'radial-gradient(circle,#d4d4d8 0%,#71717a 60%,transparent 100%)', count: 4 },
  spin: null,
};

// Sprouting seedling, green glow, bronze rim on soil.
const AWAKENING: LeagueTheme = {
  icon: Sprout,
  card: {
    background: 'radial-gradient(circle at 50% 42%,#3b2a17 0%,#22190d 55%,#0d0904 100%)',
    border: '#a16207',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 22px rgba(132,204,22,0.2)',
  },
  pattern: { image: 'radial-gradient(circle, rgba(190,242,100,0.1) 1px, transparent 1.5px)', size: '16px 16px' },
  aura: 'rgba(163,230,53,0.28)',
  sheen: 'rgba(254,249,195,0.18)',
  header: { background: 'linear-gradient(90deg,#a16207,#facc15)', text: '#1c1404' },
  title: '#fef08a',
  subtitle: '#d9f99d',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#4d7c0f 0%,#1a2e05 78%)',
    ring: '#facc15',
    icon: '#d9f99d',
    glow: 'rgba(163,230,53,0.5)',
  },
  stat: { background: 'rgba(12,8,2,0.5)', border: 'rgba(101,163,13,0.5)', label: '#d9f99d', value: '#bef264', target: '#fef08a' },
  progress: { label: '#ecfccb', track: 'rgba(0,0,0,0.5)', fill: 'linear-gradient(90deg,#65a30d,#a3e635)' },
  sparkle: '#fde047',
  percent: '#bef264',
  particle: { kind: 'rise', color: 'radial-gradient(circle,#d9f99d 0%,#84cc16 55%,transparent 100%)', count: 7 },
  spin: null,
};

// Sunrise over the sea, bronze ring, rays.
const RISING: LeagueTheme = {
  icon: Sunrise,
  card: {
    background: 'linear-gradient(180deg,#7c2d12 0%,#9a3412 26%,#b45309 38%,#1e3a5f 56%,#0b1d33 100%)',
    border: '#f59e0b',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 22px rgba(251,146,60,0.22)',
  },
  aura: 'rgba(251,191,36,0.34)',
  sheen: 'rgba(254,243,199,0.14)',
  header: { background: 'linear-gradient(90deg,#b45309,#f59e0b)', text: '#fffbeb' },
  title: '#fffbeb',
  subtitle: '#fed7aa',
  disc: {
    background: 'radial-gradient(circle at 40% 35%,#fde68a 0%,#b45309 72%)',
    ring: '#fde68a',
    icon: '#451a03',
    glow: 'rgba(251,191,36,0.55)',
  },
  stat: { background: 'rgba(15,23,42,0.5)', border: 'rgba(217,119,6,0.5)', label: '#fed7aa', value: '#fde68a', target: '#fef3c7' },
  progress: { label: '#fef3c7', track: 'rgba(15,23,42,0.55)', fill: 'linear-gradient(90deg,#f59e0b,#fde047)' },
  sparkle: '#fde68a',
  percent: '#fde68a',
  particle: { kind: 'rise', color: 'radial-gradient(circle,#fef9c3 0%,#fbbf24 55%,transparent 100%)', count: 6 },
  spin: { kind: 'rays', color: 'rgba(251,191,36,0.4)' },
};

// Hammer and bricks on blueprint paper, bronze shield.
const BUILDER: LeagueTheme = {
  icon: Hammer,
  card: {
    background: 'radial-gradient(circle at 50% 30%,#7c4a1f 0%,#4a2c12 60%,#24140a 100%)',
    border: '#c08a3e',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85)',
  },
  pattern: {
    image:
      'linear-gradient(rgba(254,215,170,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(254,215,170,0.08) 1px, transparent 1px)',
    size: '22px 22px',
  },
  aura: 'rgba(251,146,60,0.22)',
  sheen: 'rgba(254,215,170,0.12)',
  header: { background: 'linear-gradient(90deg,#92400e,#d97706)', text: '#fff7ed' },
  title: '#fed7aa',
  subtitle: '#fdba74',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#d6a25c 0%,#7c4a1d 75%)',
    ring: '#fed7aa',
    icon: '#fff7ed',
    glow: 'rgba(217,119,6,0.45)',
  },
  stat: { background: 'rgba(20,10,2,0.45)', border: 'rgba(180,83,9,0.5)', label: '#fdba74', value: '#fed7aa', target: '#fff7ed' },
  progress: { label: '#ffedd5', track: 'rgba(20,10,2,0.5)', fill: 'linear-gradient(90deg,#b45309,#f59e0b)' },
  sparkle: '#fdba74',
  percent: '#fed7aa',
  particle: { kind: 'drift', color: 'radial-gradient(circle,#fed7aa 0%,#b45309 60%,transparent 100%)', count: 5 },
  spin: null,
};

// Mountain summit with a flag, steel shield, slate sky.
const CLIMBER: LeagueTheme = {
  icon: Mountain,
  card: {
    background: 'linear-gradient(180deg,#334155 0%,#1e293b 55%,#0f172a 100%)',
    border: '#94a3b8',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 18px rgba(148,163,184,0.18)',
  },
  pattern: {
    image: 'repeating-radial-gradient(circle at 100% 100%, rgba(148,163,184,0.1) 0 1px, transparent 1px 20px)',
    size: 'auto',
  },
  aura: 'rgba(203,213,225,0.22)',
  sheen: 'rgba(241,245,249,0.14)',
  header: { background: 'linear-gradient(90deg,#64748b,#cbd5e1)', text: '#0f172a' },
  title: '#e2e8f0',
  subtitle: '#94a3b8',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#e2e8f0 0%,#475569 75%)',
    ring: '#cbd5e1',
    icon: '#f8fafc',
    glow: 'rgba(203,213,225,0.4)',
  },
  stat: { background: 'rgba(15,23,42,0.5)', border: 'rgba(148,163,184,0.4)', label: '#94a3b8', value: '#e2e8f0', target: '#f1f5f9' },
  progress: { label: '#cbd5e1', track: 'rgba(15,23,42,0.6)', fill: 'linear-gradient(90deg,#64748b,#e2e8f0)' },
  sparkle: '#e2e8f0',
  percent: '#cbd5e1',
  particle: { kind: 'fall', color: 'radial-gradient(circle,#ffffff 0%,#cbd5e1 60%,transparent 100%)', count: 7 },
  spin: null,
};

// Runner on a green shield over a running track.
const STRIVER: LeagueTheme = {
  icon: Footprints,
  card: {
    background: 'linear-gradient(160deg,#14532d 0%,#166534 45%,#052e16 100%)',
    border: '#22c55e',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 18px rgba(34,197,94,0.2)',
  },
  pattern: { image: 'repeating-linear-gradient(180deg, rgba(187,247,208,0.07) 0 1px, transparent 1px 26px)', size: 'auto' },
  aura: 'rgba(132,204,22,0.26)',
  sheen: 'rgba(187,247,208,0.16)',
  header: { background: 'linear-gradient(90deg,#15803d,#4ade80)', text: '#052e16' },
  title: '#bbf7d0',
  subtitle: '#86efac',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#4ade80 0%,#14532d 78%)',
    ring: '#bbf7d0',
    icon: '#f0fdf4',
    glow: 'rgba(74,222,128,0.45)',
  },
  stat: { background: 'rgba(2,44,22,0.5)', border: 'rgba(34,197,94,0.4)', label: '#86efac', value: '#4ade80', target: '#dcfce7' },
  progress: { label: '#dcfce7', track: 'rgba(2,44,22,0.6)', fill: 'linear-gradient(90deg,#22c55e,#a3e635)' },
  sparkle: '#bef264',
  percent: '#86efac',
  particle: { kind: 'streak', color: 'linear-gradient(90deg,transparent,#bbf7d0)', count: 4 },
  spin: null,
};

// Blue star on a silver shield, starry night sky.
const ACHIEVER: LeagueTheme = {
  icon: Star,
  card: {
    background: 'radial-gradient(circle at 50% 35%,#1e3a8a 0%,#0c1a3a 60%,#050b1c 100%)',
    border: '#94a3b8',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 18px rgba(56,189,248,0.2)',
  },
  pattern: { image: 'radial-gradient(rgba(147,197,253,0.22) 1px, transparent 1.5px)', size: '18px 18px' },
  aura: 'rgba(56,189,248,0.3)',
  sheen: 'rgba(186,230,253,0.14)',
  header: { background: 'linear-gradient(90deg,#94a3b8,#e2e8f0)', text: '#0c1a3a' },
  title: '#e0f2fe',
  subtitle: '#7dd3fc',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#7dd3fc 0%,#1e3a8a 75%)',
    ring: '#e2e8f0',
    icon: '#f0f9ff',
    glow: 'rgba(56,189,248,0.45)',
  },
  stat: { background: 'rgba(5,11,28,0.55)', border: 'rgba(125,211,252,0.3)', label: '#7dd3fc', value: '#38bdf8', target: '#e0f2fe' },
  progress: { label: '#e0f2fe', track: 'rgba(5,11,28,0.6)', fill: 'linear-gradient(90deg,#0ea5e9,#7dd3fc)' },
  sparkle: '#7dd3fc',
  percent: '#7dd3fc',
  particle: { kind: 'blink', color: 'radial-gradient(circle,#ffffff 0%,#7dd3fc 50%,transparent 100%)', count: 8 },
  spin: null,
};

// Target and arrow on a purple shield, violet crosshair grid.
const FOCUSED: LeagueTheme = {
  icon: Target,
  card: {
    background: 'radial-gradient(circle at 50% 35%,#6b21a8 0%,#3b0764 60%,#1e0536 100%)',
    border: '#a855f7',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 20px rgba(168,85,247,0.25)',
  },
  pattern: {
    image:
      'linear-gradient(rgba(233,213,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(233,213,255,0.07) 1px, transparent 1px)',
    size: '24px 24px',
  },
  aura: 'rgba(192,132,252,0.3)',
  sheen: 'rgba(243,232,255,0.14)',
  header: { background: 'linear-gradient(90deg,#7e22ce,#c084fc)', text: '#faf5ff' },
  title: '#f3e8ff',
  subtitle: '#d8b4fe',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#d8b4fe 0%,#581c87 78%)',
    ring: '#e9d5ff',
    icon: '#faf5ff',
    glow: 'rgba(192,132,252,0.5)',
  },
  stat: { background: 'rgba(30,5,54,0.5)', border: 'rgba(192,132,252,0.4)', label: '#d8b4fe', value: '#e9d5ff', target: '#faf5ff' },
  progress: { label: '#f3e8ff', track: 'rgba(30,5,54,0.6)', fill: 'linear-gradient(90deg,#a855f7,#e9d5ff)' },
  sparkle: '#e9d5ff',
  percent: '#e9d5ff',
  particle: null,
  spin: { kind: 'orbit', color: 'rgba(233,213,255,0.6)' },
};

// Phoenix on a red shield, embers rising.
const UNSTOPPABLE: LeagueTheme = {
  icon: Flame,
  card: {
    background: 'radial-gradient(circle at 50% 30%,#b91c1c 0%,#7f1d1d 55%,#2a0808 100%)',
    border: '#f87171',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 26px rgba(239,68,68,0.3)',
  },
  aura: 'rgba(249,115,22,0.32)',
  sheen: 'rgba(254,202,202,0.14)',
  header: { background: 'linear-gradient(90deg,#b91c1c,#f97316)', text: '#fff7ed' },
  title: '#fecaca',
  subtitle: '#fdba74',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#fb923c 0%,#7f1d1d 78%)',
    ring: '#fecaca',
    icon: '#fff7ed',
    glow: 'rgba(249,115,22,0.55)',
  },
  stat: { background: 'rgba(42,8,8,0.5)', border: 'rgba(248,113,113,0.4)', label: '#fca5a5', value: '#fdba74', target: '#fee2e2' },
  progress: { label: '#fee2e2', track: 'rgba(42,8,8,0.6)', fill: 'linear-gradient(90deg,#dc2626,#fb923c)' },
  sparkle: '#fdba74',
  percent: '#fdba74',
  particle: { kind: 'embers', color: 'radial-gradient(circle,#fef08a 0%,#f97316 55%,transparent 100%)', count: 7 },
  spin: null,
};

// Crown in laurel on an ornate gold-brown panel.
const MASTERY: LeagueTheme = {
  icon: Crown,
  card: {
    background: 'radial-gradient(circle at 50% 35%,#5c3d12 0%,#3a2608 60%,#1c1204 100%)',
    border: '#d4a017',
    shadow: '0 12px 28px -10px rgba(0,0,0,0.85), 0 0 22px rgba(250,204,21,0.25)',
  },
  pattern: {
    image: 'repeating-conic-gradient(from 0deg at 50% 42%, rgba(253,224,71,0.07) 0deg 8deg, transparent 8deg 16deg)',
    size: 'auto',
  },
  aura: 'rgba(250,204,21,0.3)',
  sheen: 'rgba(254,249,195,0.26)',
  header: { background: 'linear-gradient(90deg,#a16207,#facc15,#a16207)', text: '#1c1204' },
  title: '#fde047',
  subtitle: '#fcd34d',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#fde047 0%,#854d0e 78%)',
    ring: '#fef08a',
    icon: '#fffbeb',
    glow: 'rgba(250,204,21,0.55)',
  },
  stat: { background: 'rgba(28,18,4,0.55)', border: 'rgba(202,138,4,0.5)', label: '#fcd34d', value: '#fde047', target: '#fef9c3' },
  progress: { label: '#fef3c7', track: 'rgba(28,18,4,0.6)', fill: 'linear-gradient(90deg,#ca8a04,#fde047)' },
  sparkle: '#fde047',
  percent: '#fde047',
  particle: { kind: 'blink', color: 'radial-gradient(circle,#fffbeb 0%,#fde047 50%,transparent 100%)', count: 5 },
  spin: null,
};

// Winged gem in gold on a pale sky panel; the top league, so the lightest card.
const FREEDOM: LeagueTheme = {
  icon: Gem,
  card: {
    background: 'linear-gradient(160deg,#f0f9ff 0%,#bae6fd 45%,#7dd3fc 100%)',
    border: '#fbbf24',
    shadow: '0 12px 28px -10px rgba(14,116,144,0.55), 0 0 26px rgba(251,191,36,0.4)',
  },
  pattern: {
    image:
      'linear-gradient(60deg, rgba(255,255,255,0.35) 0 2px, transparent 2px 34px), linear-gradient(-60deg, rgba(255,255,255,0.25) 0 2px, transparent 2px 34px)',
    size: 'auto',
  },
  aura: 'rgba(255,255,255,0.65)',
  sheen: 'rgba(255,255,255,0.55)',
  header: { background: 'linear-gradient(90deg,#f59e0b,#fde68a,#f59e0b)', text: '#422006' },
  title: '#0c4a6e',
  subtitle: '#0369a1',
  disc: {
    background: 'radial-gradient(circle at 35% 30%,#fffbeb 0%,#fbbf24 55%,#b45309 100%)',
    ring: '#fde68a',
    icon: '#451a03',
    glow: 'rgba(251,191,36,0.6)',
  },
  stat: { background: 'rgba(255,255,255,0.7)', border: 'rgba(56,189,248,0.6)', label: '#0369a1', value: '#0c4a6e', target: '#b45309' },
  progress: { label: '#0c4a6e', track: 'rgba(255,255,255,0.75)', fill: 'linear-gradient(90deg,#0284c7,#38bdf8)' },
  sparkle: '#f59e0b',
  percent: '#0c4a6e',
  particle: { kind: 'blink', color: 'radial-gradient(circle,#ffffff 0%,#fde68a 50%,transparent 100%)', count: 6 },
  spin: { kind: 'rays', color: 'rgba(255,255,255,0.7)' },
};

// Index = league tier: 0 Failed, 1 Awakening ... 10 Freedom (same numbers as lib/league.ts).
export const LEAGUE_THEMES: LeagueTheme[] = [
  FAILED,
  AWAKENING,
  RISING,
  BUILDER,
  CLIMBER,
  STRIVER,
  ACHIEVER,
  FOCUSED,
  UNSTOPPABLE,
  MASTERY,
  FREEDOM,
];

export function leagueThemeFor(tier: number): LeagueTheme {
  const index = Math.min(Math.max(Math.round(tier), 0), LEAGUE_THEMES.length - 1);
  return LEAGUE_THEMES[index];
}
