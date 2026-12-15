import { useMemo } from "react";
import { cn } from "../../utils/cn";

export interface HourlyActivityPoint {
  hour: number;
  count: number;
}

export interface HeatmapProps {
  points?: HourlyActivityPoint[];
  className?: string;
}

function defaultPoints(): HourlyActivityPoint[] {
  return Array.from({ length: 24 }, (_, hour) => ({ hour, count: 0 }));
}

export function Heatmap({ points, className }: HeatmapProps) {
  const data = useMemo(() => points ?? defaultPoints(), [points]);
  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div
      className={cn(
        "grid h-full min-h-[240px] grid-cols-6 content-start gap-2 sm:grid-cols-8 lg:grid-cols-12",
        className,
      )}
    >
      {data.map((d) => {
        const intensity = d.count / max;
        const hasActivity = d.count > 0;
        const alpha = hasActivity ? 0.35 + intensity * 0.65 : 0;

        return (
          <div
            key={d.hour}
            title={`Hour ${d.hour}: ${d.count} events`}
            className={cn(
              "flex h-10 items-center justify-center rounded-kx-sm border text-xs font-bold tabular-nums",
              hasActivity
                ? "border-[var(--color-brand-primary)]/40 text-kx-text"
                : "border-kx-border bg-kx-surface text-kx-text-muted",
            )}
            style={
              hasActivity
                ? {
                    backgroundColor: `color-mix(in srgb, var(--color-brand-primary) ${Math.round(alpha * 100)}%, transparent)`,
                  }
                : undefined
            }
          >
            {d.hour}:00
          </div>
        );
      })}
    </div>
  );
}