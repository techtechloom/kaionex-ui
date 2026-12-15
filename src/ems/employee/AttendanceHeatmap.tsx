import { Card } from "../../components/Card";
import { Avatar } from "../../components/Avatar";
import { cn } from "../../utils/cn";

export type HeatLevel = 0 | 1 | 2 | 3 | 4;

export interface AttendanceHeatCell {
  ymd: string;
  level: HeatLevel;
  title?: string;
}

export interface AttendanceHeatmapProps {
  userName: string;
  userSrc?: string;
  weeks?: AttendanceHeatCell[][];
  loading?: boolean;
  className?: string;
}

const levelClass: Record<HeatLevel, string> = {
  0: "bg-kx-surface border-kx-border",
  1: "bg-kx-accent-muted border-kx-border",
  2: "bg-[var(--color-brand-primary)]/30 border-[var(--color-brand-primary)]/40",
  3: "bg-[var(--color-brand-primary)]/55 border-[var(--color-brand-primary)]/50",
  4: "bg-[var(--color-brand-primary)] border-[var(--color-brand-primary)]",
};

export function AttendanceHeatmap({
  userName,
  userSrc,
  weeks = [],
  loading,
  className,
}: AttendanceHeatmapProps) {
  return (
    <Card
      className={cn(className)}
      title="Attendance"
      description="Intensity by day (GitHub-style grid)."
    >
      <div className="mb-3 flex items-center gap-2">
        <Avatar name={userName} src={userSrc} size="sm" />
        <span className="text-sm font-medium text-kx-text">{userName}</span>
        {loading ? (
          <span className="text-xs text-kx-text-muted">Loading…</span>
        ) : null}
      </div>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((cell) => (
              <span
                key={cell.ymd}
                title={cell.title ?? cell.ymd}
                className={cn(
                  "size-3 rounded-[3px] border",
                  levelClass[cell.level],
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-kx-text-muted">
        Less
        <span className="mx-1 inline-flex gap-0.5 align-middle">
          {([0, 1, 2, 3, 4] as HeatLevel[]).map((l) => (
            <span
              key={l}
              className={cn("size-3 rounded-[3px] border", levelClass[l])}
            />
          ))}
        </span>
        More
      </p>
    </Card>
  );
}