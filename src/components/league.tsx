import type { CSSProperties } from 'react';
import { Clock, Sparkles, Target } from 'lucide-react';
import '@/styles/league-motion.css';
import { leagueThemeFor, type LeagueTheme, type ParticleKind } from '@/lib/league-themes';

export type LeagueProps = {
  name: string;
  tier: number; // 0 (Failed) to 10 (Freedom)
  monthLabel: string;
  studiedHours: number;
  targetHours: number;
  progress: number; // 0 to 1+
  collapsed?: boolean;
};

// A CSS custom property, e.g. cssVar('--lg-aura', '#fff').
function cssVar(name: string, value: string): CSSProperties {
  return { [name]: value } as CSSProperties;
}

export function League({
  name,
  tier,
  monthLabel,
  studiedHours,
  targetHours,
  progress,
  collapsed = false,
}: LeagueProps) {
  const theme = leagueThemeFor(tier);
  const percent = Math.round(progress * 100);
  const glow = 0.25 + (tier / 10) * 0.6; // higher leagues glow more
  const barWidth = `${Math.min(progress, 1) * 100}%`;

  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-1" title={`${name} · ${percent}% of ${monthLabel}`}>
        <LeagueBadge theme={theme} tier={tier} size="sm" glow={glow} />
        <span className="text-[10px] font-extrabold text-black dark:[color:var(--lg-percent)]" style={cssVar('--lg-percent', theme.percent)}>
          {percent}%
        </span>
      </div>
    );
  }

  return (
    <section
      aria-label="Monthly league"
      className="relative overflow-hidden rounded-2xl border p-3 shadow-md"
      style={{ background: theme.card.background, borderColor: theme.card.border, boxShadow: theme.card.shadow }}
    >
      <LeagueDecor theme={theme} />

      <div className="relative z-10">
        <div
          className="league-shine relative overflow-hidden rounded-md py-1.5 text-center text-[11px] font-extrabold tracking-[0.16em]"
          style={{ background: theme.header.background, color: theme.header.text }}
        >
          MONTHLY LEAGUE
        </div>

        <div className="mt-4 flex flex-col items-center">
          <LeagueBadge theme={theme} tier={tier} size="lg" glow={glow} />
          <p className="mt-3 text-lg font-extrabold" style={{ color: theme.title }}>
            {name}
          </p>
          <p className="text-[10px] font-bold tracking-[0.14em]" style={{ color: theme.subtitle }}>
            {monthLabel.toUpperCase()}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Stat theme={theme} icon={<Clock size={13} />} label="Studied" value={`${studiedHours.toFixed(1)}h`} valueColor={theme.stat.value} />
          <Stat theme={theme} icon={<Target size={13} />} label="Target" value={`${targetHours.toFixed(1)}h`} valueColor={theme.stat.target} />
        </div>

        <div className="mt-4">
          <div className="mb-1 flex justify-between text-[10px] font-bold" style={{ color: theme.progress.label }}>
            <span>Progress</span>
            <span>{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.min(percent, 100)}
            className="h-2 overflow-hidden rounded-full"
            style={{ background: theme.progress.track }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-700"
              style={{ width: barWidth, background: theme.progress.fill }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Background layers: optional texture, breathing glow, light sweep and drifting particles.
// They sit behind the content and never take up space.
function LeagueDecor({ theme }: { theme: LeagueTheme }) {
  const particles = theme.particle;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {theme.pattern && (
        <div className="absolute inset-0" style={{ backgroundImage: theme.pattern.image, backgroundSize: theme.pattern.size }} />
      )}
      <div className="lg-aura" style={cssVar('--lg-aura', theme.aura)} />
      <div className="lg-sheen" style={cssVar('--lg-sheen', theme.sheen)} />
      {particles &&
        Array.from({ length: particles.count }, (_, i) => (
          <Particle key={i} kind={particles.kind} color={particles.color} index={i} />
        ))}
    </div>
  );
}

// Positions and timing come from the index, not random numbers, so the server and the browser render the same markup.
function Particle({ kind, color, index }: { kind: ParticleKind; color: string; index: number }) {
  const left = `${((index * 37) % 80) + 8}%`;
  const top = `${((index * 53) % 70) + 12}%`;
  const size = 3 + (index % 3); // 3 to 5 px
  const streak = kind === 'streak';
  const placedFromTop = kind === 'blink' || streak;
  return (
    <span
      className={`lg-p lg-${kind}`}
      style={{
        left,
        top: placedFromTop ? top : undefined,
        width: streak ? 36 : size,
        height: streak ? 2 : size,
        background: color,
        animationDuration: `${6 + ((index * 7) % 5)}s`,
        animationDelay: `-${((index * 2.3) % 9).toFixed(1)}s`,
      }}
    />
  );
}

// Turning ring behind the badge. Only the large badge has one; the sidebar badge stays small and plain.
function spinStyle(spin: { kind: 'rays' | 'orbit'; color: string }): CSSProperties {
  if (spin.kind === 'orbit') return cssVar('--lg-orbit', spin.color);
  const rays = `repeating-conic-gradient(${spin.color} 0deg 8deg, transparent 8deg 30deg)`;
  const fade = 'radial-gradient(circle, transparent 46%, #000 52%, #000 72%, transparent 74%)';
  return { background: rays, WebkitMaskImage: fade, maskImage: fade };
}

function LeagueBadge({
  theme,
  tier,
  size,
  glow,
}: {
  theme: LeagueTheme;
  tier: number;
  size: 'sm' | 'lg';
  glow: number;
}) {
  const disc = size === 'lg' ? 'h-16 w-16' : 'h-10 w-10';
  const iconSize = size === 'lg' ? 30 : 18;
  const Icon = theme.icon;
  const spin = size === 'lg' ? theme.spin : null;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="league-glow absolute inset-0 rounded-full blur-md"
        style={{ background: theme.disc.glow, ...cssVar('--glow', String(glow)) }}
      />
      {spin && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute ${spin.kind === 'orbit' ? 'lg-orbit' : 'lg-rays'}`}
          style={{ top: -12, right: -12, bottom: -12, left: -12, ...spinStyle(spin) }}
        />
      )}
      <div
        className={`relative flex ${disc} items-center justify-center rounded-full`}
        style={{ background: theme.disc.background, boxShadow: `0 0 0 4px ${theme.disc.ring}` }}
      >
        <Icon size={iconSize} color={theme.disc.icon} aria-hidden="true" />
        {tier >= 1 && (
          <Sparkles
            size={size === 'lg' ? 18 : 10}
            color={theme.sparkle}
            aria-hidden="true"
            className="league-sparkle absolute -right-1 -top-1"
          />
        )}
      </div>
    </div>
  );
}

function Stat({
  theme,
  icon,
  label,
  value,
  valueColor,
}: {
  theme: LeagueTheme;
  icon: React.ReactNode;
  label: string;
  value: string;
  valueColor: string;
}) {
  return (
    <div className="rounded-xl border px-2 py-2 text-center" style={{ background: theme.stat.background, borderColor: theme.stat.border }}>
      <div className="flex items-center justify-center gap-1 text-[9px] font-bold tracking-[0.1em]" style={{ color: theme.stat.label }}>
        {icon}
        {label.toUpperCase()}
      </div>
      <div className="mt-0.5 text-sm font-extrabold" style={{ color: valueColor }}>
        {value}
      </div>
    </div>
  );
}
