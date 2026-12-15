import type { ReactNode } from "react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { Heatmap } from "../employee/Heatmap";
import { AlertBanner } from "../../components/AlertBanner";
import { EmptyState } from "../../components/EmptyState";
import { cn } from "../../utils/cn";

export interface AppDashboardEmployeeOption {
  id: string;
  name: string;
}

export interface AppDashboardProps {
  loading?: boolean;
  error?: string;
  employees?: AppDashboardEmployeeOption[];
  selectedEmployeeId?: string;
  onEmployeeChange?: (id: string) => void;
  heatmapPoints?: Parameters<typeof Heatmap>[0]["points"];
  snapshots?: { id: string; email: string; status: string; windowTitle: string }[];
  onRefresh?: () => void;
  onClearActivities?: () => void;
  presenceSlot?: ReactNode;
  className?: string;
}

export function AppDashboard({
  loading,
  error,
  employees = [],
  selectedEmployeeId = "ALL",
  onEmployeeChange,
  heatmapPoints,
  snapshots = [],
  onRefresh,
  onClearActivities,
  presenceSlot,
  className,
}: AppDashboardProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-[12rem] flex-1">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-kx-text-muted">
              Employee filter
            </span>
            <select
              value={selectedEmployeeId}
              onChange={(e) => onEmployeeChange?.(e.target.value)}
              className="h-10 w-full max-w-xs rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 text-sm"
            >
              <option value="ALL">All employees</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          {onRefresh ? (
            <Button variant="secondary" size="sm" onClick={onRefresh}>
              Refresh
            </Button>
          ) : null}
          {onClearActivities ? (
            <Button variant="danger" size="sm" onClick={onClearActivities}>
              Clear activities
            </Button>
          ) : null}
        </div>
      </div>

      {error ? <AlertBanner tone="error" title={error} /> : null}
      {presenceSlot}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Activity heatmap" description="Events by hour of day">
          {loading ? (
            <p className="text-sm text-kx-text-muted">Loading…</p>
          ) : (
            <Heatmap points={heatmapPoints} />
          )}
        </Card>
        <Card title="Live snapshots" description="Latest window per employee">
          {snapshots.length === 0 && !loading ? (
            <EmptyState title="No snapshots" description="Activity will appear here." />
          ) : (
            <ul className="max-h-64 space-y-2 overflow-y-auto text-sm">
              {snapshots.map((s) => (
                <li
                  key={s.id}
                  className="rounded-kx-md border border-kx-border px-3 py-2"
                >
                  <p className="font-medium text-kx-text">{s.email}</p>
                  <p className="text-xs text-kx-text-muted">
                    {s.status} · {s.windowTitle}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}