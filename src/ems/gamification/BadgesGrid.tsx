import { Card } from "../../components/Card";
import { StatCard } from "../../components/StatCard";
import { cn } from "../../utils/cn";
import { formatUnlockDate } from "../shared";
import { BadgeIcon } from "./BadgeIcon";
import type { BadgeItem, GamificationStats } from "./types";

export interface BadgesGridProps {
  badges?: BadgeItem[];
  stats?: GamificationStats | null;
}

export function BadgesGrid({ badges = [], stats }: BadgesGridProps) {
  return (
    <div className="space-y-4">
      {stats ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Total points", value: stats.totalPoints ?? 0 },
            { label: "Focus blocks", value: stats.focusBlocksCompleted ?? 0 },
            { label: "On-time tasks", value: stats.tasksCompletedOnTime ?? 0 },
            { label: "Flow streak", value: `${stats.currentStreak ?? 0}d` },
            { label: "Early bird", value: `${stats.earlyBirdStreak ?? 0}d` },
            { label: "Meetings", value: stats.meetingsLogged ?? 0 },
          ].map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} tone="brand" />
          ))}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {badges.map((badge) => {
          const unlocked = Boolean(badge.unlocked);
          const pct = unlocked
            ? 100
            : Math.min(100, Number(badge.progress?.percent) || 0);

          return (
            <Card
              key={badge.badgeKey}
              className={cn(
                "relative overflow-hidden",
                unlocked && "ring-1 ring-[var(--color-brand-primary)]/30",
                !unlocked && "opacity-90 grayscale",
              )}
            >
              {!unlocked ? (
                <span className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-kx-inactive-muted text-sm">
                  <BadgeIcon name="Lock" />
                </span>
              ) : null}

              <div className="mb-3 inline-flex size-12 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-2xl">
                <BadgeIcon name={badge.icon} className="text-2xl" />
              </div>

              <h3 className="font-kx-display text-base font-semibold text-kx-text">
                {badge.title}
              </h3>
              <p className="mt-1 text-sm text-kx-text-muted">{badge.description}</p>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-kx-warning">+{badge.points} pts</span>
                {unlocked ? (
                  <span className="text-kx-success">
                    Unlocked {formatUnlockDate(badge.unlockedAt)}
                  </span>
                ) : (
                  <span className="text-kx-text-muted">
                    {badge.progress?.current ?? 0}/{badge.progress?.target ?? "—"}
                  </span>
                )}
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-kx-inactive-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700",
                    unlocked
                      ? "bg-kx-success"
                      : "bg-kx-inactive",
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
              {!unlocked ? (
                <p className="mt-1 text-right text-[10px] font-medium text-kx-text-muted">
                  {pct}% toward unlock
                </p>
              ) : null}
            </Card>
          );
        })}
      </div>
    </div>
  );
}