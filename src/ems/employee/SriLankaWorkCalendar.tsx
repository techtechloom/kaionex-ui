import { useMemo } from "react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";
import { DOW, buildMonthGrid, formatYmd } from "./calendarUtils";

export interface CalendarDayMarker {
  ymd: string;
  holiday?: boolean;
  leave?: boolean;
}

export interface SriLankaWorkCalendarProps {
  year: number;
  monthIndex: number;
  onMonthChange?: (year: number, monthIndex: number) => void;
  selectedYmd?: string;
  onSelectDate?: (ymd: string) => void;
  markers?: CalendarDayMarker[];
  className?: string;
}

export function SriLankaWorkCalendar({
  year,
  monthIndex,
  onMonthChange,
  selectedYmd,
  onSelectDate,
  markers = [],
  className,
}: SriLankaWorkCalendarProps) {
  const cells = useMemo(
    () => buildMonthGrid(year, monthIndex),
    [year, monthIndex],
  );
  const markerMap = useMemo(() => {
    const m = new Map<string, CalendarDayMarker>();
    for (const mk of markers) m.set(mk.ymd, mk);
    return m;
  }, [markers]);
  const todayYmd = formatYmd(new Date());
  const monthLabel = new Date(year, monthIndex, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  function shiftMonth(delta: number) {
    const d = new Date(year, monthIndex + delta, 1);
    onMonthChange?.(d.getFullYear(), d.getMonth());
  }

  return (
    <Card
      className={cn(className)}
      title="Work calendar"
      description="Month view with holidays and leave markers."
      actions={
        <div className="flex items-center gap-1">
          <Button variant="icon" size="sm" onClick={() => shiftMonth(-1)} aria-label="Previous month">
            ‹
          </Button>
          <Button variant="icon" size="sm" onClick={() => shiftMonth(1)} aria-label="Next month">
            ›
          </Button>
        </div>
      }
    >
      <p className="mb-3 text-center text-sm font-semibold text-kx-text">
        {monthLabel}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-kx-text-muted">
        {DOW.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          const mk = markerMap.get(cell.ymd);
          const isToday = cell.ymd === todayYmd;
          const selected = cell.ymd === selectedYmd;
          return (
            <button
              key={cell.ymd}
              type="button"
              onClick={() => onSelectDate?.(cell.ymd)}
              className={cn(
                "flex flex-col items-center rounded-kx-sm py-1 text-xs tabular-nums",
                !cell.inMonth && "text-kx-text-subtle opacity-60",
                cell.inMonth && "text-kx-text hover:bg-kx-surface",
                selected && "bg-kx-accent-muted",
                isToday && "font-bold text-[var(--color-brand-primary)]",
              )}
            >
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full",
                  isToday && "bg-[var(--color-brand-primary)] text-white",
                )}
              >
                {cell.date.getDate()}
              </span>
              <span className="mt-0.5 flex gap-0.5">
                {mk?.holiday ? (
                  <span className="size-1 rounded-full bg-kx-warning" title="Holiday" />
                ) : null}
                {mk?.leave ? (
                  <span className="size-1 rounded-full bg-kx-info" title="Leave" />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}