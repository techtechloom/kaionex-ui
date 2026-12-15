import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";
import { SelectInput, TextInput } from "../../components/FormInputs";
import { SimpleBarChart } from "../shared";
import type {
  CompareChartData,
  CompanyReportSettings,
  ReportGoals,
  ReportUser,
} from "./types";

export const REPORT_ROLLUPS = [
  { id: "day", label: "Daily" },
  { id: "week", label: "Weekly" },
  { id: "month", label: "Monthly" },
] as const;

export interface ReportChartControlsProps {
  isAdmin?: boolean;
  users: ReportUser[];
  reportDepartment: string;
  onReportDepartmentChange: (value: string) => void;
  reportRollup: string;
  onReportRollupChange: (value: string) => void;
  compareIds: string[];
  onCompareIdsChange: (ids: string[]) => void;
  compareData?: CompareChartData | null;
  compareLoading?: boolean;
  onRunCompare?: () => void;
  onShareLink?: () => void;
  shareUrl?: string;
  onExportChartsPdf?: () => void;
  companySettings?: CompanyReportSettings | null;
  goalsDraft?: ReportGoals | null;
  onGoalsDraftChange?: (goals: ReportGoals) => void;
  onSaveCompanySettings?: (partial: Partial<CompanyReportSettings>) => void;
  settingsSaving?: boolean;
}

const defaultGoals = (): ReportGoals => ({
  scorePercent: 80,
  tasksPerDay: 5,
  activeMinutesPerDay: 120,
});

/** Presentational chart options panel (CSS compare bars, no chart libs). */
export function ReportChartControls({
  isAdmin = false,
  users,
  reportDepartment,
  onReportDepartmentChange,
  reportRollup,
  onReportRollupChange,
  compareIds,
  onCompareIdsChange,
  compareData,
  compareLoading = false,
  onRunCompare,
  onShareLink,
  shareUrl,
  onExportChartsPdf,
  companySettings,
  goalsDraft,
  onGoalsDraftChange,
  onSaveCompanySettings,
  settingsSaving = false,
}: ReportChartControlsProps) {
  const departments = [
    ...new Set(users.map((u) => u.department).filter(Boolean)),
  ].sort() as string[];

  const goals = goalsDraft ?? companySettings?.reportGoals ?? defaultGoals();

  const compareBars =
    compareData?.rows?.map((row) => {
      const emp = compareData.employees[0];
      if (!emp) return { label: row.dateLabel, value: 0 };
      const key = `score_${emp.userId}`;
      return {
        label: String(row.dateLabel),
        value: Number(row[key]) || 0,
      };
    }) ?? [];

  return (
    <div
      className={cn(
        "space-y-4 rounded-kx-xl border border-kx-border bg-kx-surface-raised shadow-kx-sm",
      )}
    >
      <div className="border-b border-kx-border px-5 py-4">
        <h3 className="text-sm font-semibold text-kx-text">Chart options</h3>
      </div>
      <div className="flex flex-wrap gap-3 px-5">
        {isAdmin ? (
          <SelectInput
            label="Department"
            value={reportDepartment}
            onChange={(e) => onReportDepartmentChange(e.target.value)}
            className="min-w-[10rem]"
            options={[
              { value: "", label: "All departments" },
              ...departments.map((d) => ({ value: d, label: d })),
            ]}
          />
        ) : null}
        <SelectInput
          label="Group by"
          value={reportRollup}
          onChange={(e) => onReportRollupChange(e.target.value)}
          className="min-w-[10rem]"
          options={REPORT_ROLLUPS.map((r) => ({ value: r.id, label: r.label }))}
        />
      </div>

      {isAdmin ? (
        <div className="space-y-3 border-t border-kx-border px-5 py-4">
          <p className="text-xs font-semibold text-kx-text">
            Compare employees (scores)
          </p>
          <select
            multiple
            value={compareIds}
            onChange={(e) =>
              onCompareIdsChange(
                Array.from(e.target.selectedOptions, (o) => o.value),
              )
            }
            className="min-h-[5rem] min-w-[14rem] rounded-kx-md border border-kx-border bg-kx-surface-raised px-2 py-2 text-sm"
          >
            {users
              .filter(
                (u) => u.role === "employee" || u.role === "manager" || !u.role,
              )
              .map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name || u.email}
                </option>
              ))}
          </select>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={compareIds.length < 2 || compareLoading}
              onClick={onRunCompare}
            >
              {compareLoading ? "…" : "Compare selected"}
            </Button>
          </div>
          {compareBars.length > 0 ? (
            <SimpleBarChart
              items={compareBars}
              maxValue={100}
              caption="Score trend (first selected employee)"
              valueFormatter={(v) => `${v}%`}
            />
          ) : null}
        </div>
      ) : null}

      {isAdmin && onSaveCompanySettings ? (
        <div className="space-y-3 border-t border-kx-border px-5 py-4">
          <p className="text-xs font-semibold text-kx-text">
            Report goals (reference lines)
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <TextInput
              label="Min score %"
              type="number"
              min={0}
              max={100}
              value={goals.scorePercent}
              onChange={(e) =>
                onGoalsDraftChange?.({
                  ...goals,
                  scorePercent: Number(e.target.value),
                })
              }
            />
            <TextInput
              label="Tasks / day"
              type="number"
              min={0}
              value={goals.tasksPerDay}
              onChange={(e) =>
                onGoalsDraftChange?.({
                  ...goals,
                  tasksPerDay: Number(e.target.value),
                })
              }
            />
            <TextInput
              label="Active min / day"
              type="number"
              min={0}
              value={goals.activeMinutesPerDay}
              onChange={(e) =>
                onGoalsDraftChange?.({
                  ...goals,
                  activeMinutesPerDay: Number(e.target.value),
                })
              }
            />
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={settingsSaving || !goalsDraft}
            onClick={() =>
              goalsDraft &&
              onSaveCompanySettings({ reportGoals: goalsDraft })
            }
          >
            {settingsSaving ? "Saving…" : "Save goals"}
          </Button>
          <div className="flex flex-wrap gap-4 text-xs text-kx-text-muted">
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={
                  companySettings?.showSriLankaHolidaysOnCalendar !== false
                }
                onChange={(e) =>
                  onSaveCompanySettings({
                    showSriLankaHolidaysOnCalendar: e.target.checked,
                  })
                }
              />
              SL holidays on poster calendar
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={companySettings?.showGlobalMarketingDays !== false}
                onChange={(e) =>
                  onSaveCompanySettings({
                    showGlobalMarketingDays: e.target.checked,
                  })
                }
              />
              Global marketing days on calendar
            </label>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 border-t border-kx-border px-5 py-4">
        {isAdmin && onShareLink ? (
          <Button type="button" variant="secondary" size="sm" onClick={onShareLink}>
            Create client share link
          </Button>
        ) : null}
        {onExportChartsPdf ? (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onExportChartsPdf}
          >
            Print / PDF charts
          </Button>
        ) : null}
        {shareUrl ? (
          <p className="w-full break-all text-xs text-[var(--color-brand-primary)]">
            Share: {shareUrl}
          </p>
        ) : null}
      </div>
    </div>
  );
}