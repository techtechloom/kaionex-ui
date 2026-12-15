import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export interface MarketingDayItem {
  id: string;
  label: string;
  dateLabel: string;
  hint?: string;
}

export interface MarketingCalendarPanelProps {
  monthLabel: string;
  days: MarketingDayItem[];
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
  className?: string;
}

export function MarketingCalendarPanel({
  monthLabel,
  days,
  onPrevMonth,
  onNextMonth,
  className,
}: MarketingCalendarPanelProps) {
  return (
    <Card
      className={cn(className)}
      title="Marketing calendar"
      description="Campaigns and observances."
      actions={
        <div className="flex items-center gap-1">
          <Button variant="icon" size="sm" onClick={onPrevMonth} aria-label="Previous">
            ‹
          </Button>
          <span className="text-xs font-medium text-kx-text">{monthLabel}</span>
          <Button variant="icon" size="sm" onClick={onNextMonth} aria-label="Next">
            ›
          </Button>
        </div>
      }
    >
      <ul className="space-y-2">
        {days.map((d) => (
          <li
            key={d.id}
            className="rounded-kx-md border border-kx-border px-3 py-2"
          >
            <p className="text-sm font-medium text-kx-text">{d.label}</p>
            <p className="text-xs text-kx-text-muted">
              {d.dateLabel}
              {d.hint ? ` · ${d.hint}` : ""}
            </p>
          </li>
        ))}
      </ul>
      <div
        className="mt-4 flex h-32 items-center justify-center rounded-kx-lg border border-dashed border-kx-border bg-kx-surface text-xs text-kx-text-muted"
        aria-hidden
      >
        Calendar chart placeholder
      </div>
    </Card>
  );
}