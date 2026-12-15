import { useMemo } from "react";
import { cn } from "../../utils/cn";

export interface ActivitySeriesPoint {
  label: string;
  value: number;
}

export interface ActivityLineChartProps {
  points?: ActivitySeriesPoint[];
  className?: string;
  height?: number;
}

export function ActivityLineChart({
  points = [],
  className,
  height = 240,
}: ActivityLineChartProps) {
  const { path, maxY } = useMemo(() => {
    if (points.length === 0) return { path: "", maxY: 1 };
    const max = Math.max(...points.map((p) => p.value), 1);
    const w = 100;
    const h = 100;
    const step = points.length > 1 ? w / (points.length - 1) : 0;
    const coords = points.map((p, i) => {
      const x = points.length > 1 ? i * step : w / 2;
      const y = h - (p.value / max) * (h - 8) - 4;
      return `${x},${y}`;
    });
    return { path: `M ${coords.join(" L ")}`, maxY: max };
  }, [points]);

  if (points.length === 0) {
    return (
      <div
        className={cn(
          "flex items-center justify-center text-sm text-kx-text-muted",
          className,
        )}
        style={{ minHeight: height }}
      >
        No activity data yet
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn("w-full text-[var(--color-brand-primary)]", className)}
      style={{ height }}
      role="img"
      aria-label={`Activity line chart, peak ${maxY} events`}
    >
      <line
        x1="0"
        y1="98"
        x2="100"
        y2="98"
        stroke="var(--color-border, #ccc)"
        strokeWidth="0.5"
        vectorEffect="non-scaling-stroke"
      />
      {[25, 50, 75].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="100"
          y2={y}
          stroke="var(--color-border, #ccc)"
          strokeWidth="0.25"
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
          opacity="0.5"
        />
      ))}
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}