import { Avatar } from "../../components/Avatar";
import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { Spinner } from "../../components/Spinner";
import { cn } from "../../utils/cn";
import { BadgeIcon } from "./BadgeIcon";
import type { LeaderboardEntry, LeaderboardPeriod } from "./types";

export const LEADERBOARD_TABS = [{ id: "points", label: "Points rank" }] as const;

const PODIUM = [
  {
    place: 2,
    height: "h-28",
    ring: "ring-kx-inactive",
    bar: "from-kx-inactive-muted to-kx-inactive",
    label: "Silver",
  },
  {
    place: 1,
    height: "h-36",
    ring: "ring-kx-warning",
    bar: "from-kx-warning-muted to-kx-warning",
    label: "Gold",
  },
  {
    place: 3,
    height: "h-24",
    ring: "ring-orange-400/60",
    bar: "from-orange-200 to-orange-400",
    label: "Bronze",
  },
] as const;

function formatPoints(value: unknown) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "0.0";
  return n.toFixed(1);
}

function PodiumCard({
  entry,
  placeMeta,
}: {
  entry?: LeaderboardEntry;
  placeMeta: (typeof PODIUM)[number];
}) {
  if (!entry) {
    return (
      <div className="flex flex-1 flex-col items-center justify-end">
        <div
          className={cn(
            "w-full max-w-[9rem] rounded-t-xl bg-gradient-to-b opacity-40",
            placeMeta.bar,
            placeMeta.height,
          )}
        />
        <p className="mt-2 text-xs text-kx-text-muted">—</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-end">
      <div
        className={cn(
          "relative mb-2 flex flex-col items-center",
          placeMeta.place === 1 && "-mt-2",
        )}
      >
        <div className={cn("rounded-full ring-2 ring-offset-2 ring-offset-kx-surface-raised", placeMeta.ring)}>
          <Avatar name={entry.name} src={entry.profilePhoto} emoji={entry.avatarEmoji} size="sm" />
        </div>
        <span className="mt-2 text-center text-sm font-semibold text-kx-text">
          {entry.name}
        </span>
        <span className="text-xs font-medium text-[var(--color-brand-primary)]">
          {formatPoints(entry.stats?.totalPoints)} pts
        </span>
        <div className="mt-1 flex flex-wrap justify-center gap-0.5">
          {(entry.badges || []).slice(0, 4).map((b) => (
            <span
              key={b.badgeKey}
              title={b.title}
              className="inline-flex size-6 items-center justify-center rounded-full bg-kx-accent-muted"
            >
              <BadgeIcon name={b.icon} className="text-sm" />
            </span>
          ))}
        </div>
      </div>
      <div
        className={cn(
          "flex w-full max-w-[9rem] items-start justify-center rounded-t-xl bg-gradient-to-b pt-3 text-lg font-bold text-white shadow-inner",
          placeMeta.bar,
          placeMeta.height,
        )}
      >
        #{placeMeta.place}
      </div>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-kx-text-muted">
        {placeMeta.label}
      </p>
    </div>
  );
}

export interface LeaderboardProps {
  entries?: LeaderboardEntry[];
  tab?: string;
  onTabChange?: (tab: string) => void;
  period?: LeaderboardPeriod;
  onPeriodChange?: (period: LeaderboardPeriod) => void;
  loading?: boolean;
  hideBadges?: boolean;
  onDownloadWhy?: (entry: LeaderboardEntry) => void;
}

export function Leaderboard({
  entries = [],
  tab = "points",
  onTabChange,
  period = "weekly",
  onPeriodChange,
  loading = false,
  hideBadges = false,
  onDownloadWhy,
}: LeaderboardProps) {
  const byPlace: Record<number, LeaderboardEntry | undefined> = {};
  for (const e of entries) {
    if (e.rank >= 1 && e.rank <= 3) byPlace[e.rank] = e;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 rounded-kx-lg bg-kx-surface p-1">
          {LEADERBOARD_TABS.map((t) => (
            <Button
              key={t.id}
              type="button"
              size="sm"
              variant={tab === t.id ? "soft" : "ghost"}
              onClick={() => onTabChange?.(t.id)}
            >
              🏆 {t.label}
            </Button>
          ))}
        </div>
        <div className="flex gap-1 rounded-kx-lg bg-kx-surface p-1">
          {(
            [
              { id: "weekly", label: "Week" },
              { id: "monthly", label: "Month" },
              { id: "all_time", label: "All time" },
            ] as const
          ).map((p) => (
            <Button
              key={p.id}
              type="button"
              size="sm"
              variant={period === p.id ? "soft" : "ghost"}
              onClick={() => onPeriodChange?.(p.id)}
            >
              {p.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-kx-xl border border-kx-border bg-kx-surface-raised p-5 shadow-kx-sm sm:p-6">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-kx-text">
          <span aria-hidden>🏆</span> Top podium
        </h3>
        {loading ? (
          <Spinner label="Loading leaderboard" className="min-h-[10rem]" />
        ) : entries.length === 0 ? (
          <EmptyState
            title="No rankings yet"
            description="Points from on-time starts, tasks, and weekly hours will appear here."
            className="border-solid py-8"
          />
        ) : (
          <div className="flex items-end justify-center gap-2 sm:gap-4">
            {PODIUM.map((meta) => (
              <PodiumCard key={meta.place} entry={byPlace[meta.place]} placeMeta={meta} />
            ))}
          </div>
        )}
      </div>

      <div className="overflow-x-auto rounded-kx-xl border border-kx-border bg-kx-surface-raised shadow-kx-sm">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="border-b border-kx-border text-xs uppercase tracking-wide text-kx-text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">#</th>
              <th className="px-4 py-3 font-semibold">Employee</th>
              <th className="px-4 py-3 font-semibold">Points</th>
              {!hideBadges ? (
                <th className="px-4 py-3 font-semibold">Badges</th>
              ) : null}
              {onDownloadWhy ? (
                <th className="px-4 py-3 text-right font-semibold">Why</th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-kx-border">
            {entries.map((entry) => (
              <tr key={entry._id} className="hover:bg-kx-surface">
                <td className="px-4 py-3 font-bold text-kx-text">{entry.rank}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={entry.name}
                      src={entry.profilePhoto}
                      emoji={entry.avatarEmoji}
                      size="xs"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-kx-text">{entry.name}</p>
                      <p className="truncate text-xs text-kx-text-muted">
                        {entry.department}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold text-[var(--color-brand-primary)]">
                  {formatPoints(entry.stats?.totalPoints)}
                </td>
                {!hideBadges ? (
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {(entry.badges || []).length === 0 ? (
                        <span className="text-xs text-kx-text-subtle">—</span>
                      ) : (
                        (entry.badges || []).map((b) => (
                          <span
                            key={b.badgeKey}
                            title={b.title}
                            className="inline-flex size-7 items-center justify-center rounded-kx-md bg-kx-accent-muted"
                          >
                            <BadgeIcon name={b.icon} />
                          </span>
                        ))
                      )}
                    </div>
                  </td>
                ) : null}
                {onDownloadWhy ? (
                  <td className="px-4 py-3 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDownloadWhy(entry)}
                    >
                      Download
                    </Button>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}