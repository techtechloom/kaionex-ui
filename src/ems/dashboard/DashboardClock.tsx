import { cn } from "../../utils/cn";

export interface DashboardClockProps {
  /** ISO string or Date for presentational display */
  now?: string | Date;
  className?: string;
}

export function DashboardClock({ now, className }: DashboardClockProps) {
  const date =
    now instanceof Date
      ? now
      : now
        ? new Date(now)
        : new Date();
  const hourAngle = (date.getHours() % 12) * 30 + date.getMinutes() / 2;
  const minuteAngle = date.getMinutes() * 6;
  const label = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <time
      dateTime={date.toISOString()}
      aria-label={label}
      className={cn(
        "flex flex-col items-start justify-between gap-2 text-[var(--color-brand-primary)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 40 40"
        className="size-8 shrink-0"
        aria-hidden
        fill="none"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.5"
        />
        {[0, 90, 180, 270].map((angle) => (
          <line
            key={angle}
            x1="20"
            y1="4"
            x2="20"
            y2="7"
            stroke="currentColor"
            strokeWidth="1.5"
            transform={`rotate(${angle} 20 20)`}
          />
        ))}
        <line
          x1="20"
          y1="20"
          x2="20"
          y2="11"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform={`rotate(${hourAngle} 20 20)`}
        />
        <line
          x1="20"
          y1="20"
          x2="20"
          y2="7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${minuteAngle} 20 20)`}
        />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
      </svg>
      <span className="text-xs text-kx-text-muted">Local time</span>
      <span className="text-base font-bold tabular-nums text-kx-text">
        {label}
      </span>
    </time>
  );
}