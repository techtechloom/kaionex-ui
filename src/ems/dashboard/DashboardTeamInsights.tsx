import { Card } from "../../components/Card";
import { Avatar } from "../../components/Avatar";
import { StatCard } from "../../components/StatCard";
import { cn } from "../../utils/cn";

export interface TeamMemberHours {
  id: string;
  name: string;
  hoursLabel: string;
  avatarSrc?: string;
}

export interface DashboardTeamInsightsProps {
  weekLabel: string;
  totalHoursLabel: string;
  members: TeamMemberHours[];
  loading?: boolean;
  chartPlaceholder?: boolean;
  className?: string;
}

export function DashboardTeamInsights({
  weekLabel,
  totalHoursLabel,
  members,
  loading,
  chartPlaceholder = true,
  className,
}: DashboardTeamInsightsProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard label="This week" value={weekLabel} tone="brand" />
        <StatCard label="Team hours" value={totalHoursLabel} tone="success" />
      </div>
      <Card title="Hours by teammate">
        {loading ? (
          <p className="text-sm text-kx-text-muted">Loading team data…</p>
        ) : (
          <ul className="space-y-2">
            {members.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between gap-2 rounded-kx-md border border-kx-border px-3 py-2"
              >
                <span className="flex items-center gap-2">
                  <Avatar name={m.name} src={m.avatarSrc} size="xs" />
                  <span className="text-sm text-kx-text">{m.name}</span>
                </span>
                <span className="text-sm font-semibold tabular-nums text-kx-text">
                  {m.hoursLabel}
                </span>
              </li>
            ))}
          </ul>
        )}
        {chartPlaceholder ? (
          <div
            className="mt-4 flex h-40 items-center justify-center rounded-kx-lg border border-dashed border-kx-border bg-kx-surface text-xs text-kx-text-muted"
            aria-hidden
          >
            Chart placeholder
          </div>
        ) : null}
      </Card>
    </div>
  );
}