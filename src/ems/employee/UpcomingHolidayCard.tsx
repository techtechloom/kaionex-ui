import { Card } from "../../components/Card";
import { StatusChip } from "../../components/StatusChip";
import { EmptyState } from "../../components/EmptyState";
import { cn } from "../../utils/cn";

export interface HolidayItem {
  id: string;
  name: string;
  dateLabel: string;
  typeLabel?: string;
}

export interface UpcomingHolidayCardProps {
  holidays: HolidayItem[];
  className?: string;
}

export function UpcomingHolidayCard({
  holidays,
  className,
}: UpcomingHolidayCardProps) {
  return (
    <Card
      className={cn(className)}
      title="Upcoming holidays"
      description="Public and company observances."
    >
      {holidays.length === 0 ? (
        <EmptyState title="No holidays soon" description="Check back later." />
      ) : (
        <ul className="space-y-2">
          {holidays.map((h) => (
            <li
              key={h.id}
              className="flex items-center justify-between gap-2 rounded-kx-md border border-kx-border px-3 py-2"
            >
              <div>
                <p className="text-sm font-medium text-kx-text">{h.name}</p>
                <p className="text-xs text-kx-text-muted">{h.dateLabel}</p>
              </div>
              {h.typeLabel ? (
                <StatusChip label={h.typeLabel} tone="info" />
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}