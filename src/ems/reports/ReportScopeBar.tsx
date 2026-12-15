import { Button } from "../../components/Button";
import { SelectInput, TextInput } from "../../components/FormInputs";
import { cn } from "../../utils/cn";
import type { ReportPresetId, ReportScopeBarProps } from "./types";

export const REPORT_PRESETS: { id: ReportPresetId; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
  { id: "custom", label: "Custom" },
];

export function ReportScopeBar({
  preset,
  onPresetChange,
  start,
  end,
  onStartChange,
  onEndChange,
  userId = "",
  onUserIdChange,
  users = [],
  department = "",
  onDepartmentChange,
  departments = [],
  showEmployee = true,
  showDepartment = false,
  onApply,
  applying = false,
  applyLabel = "Generate",
  extraActions,
}: ReportScopeBarProps) {
  return (
    <div
      className={cn(
        "space-y-4 rounded-kx-xl border border-kx-border bg-kx-surface-raised p-4 shadow-kx-sm sm:p-5",
      )}
    >
      <div className="flex flex-wrap gap-2">
        {REPORT_PRESETS.map((p) => (
          <Button
            key={p.id}
            type="button"
            size="sm"
            variant={preset === p.id ? "soft" : "secondary"}
            onClick={() => onPresetChange?.(p.id)}
          >
            {p.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-2 lg:grid-cols-5">
        <TextInput
          label="Start"
          type="date"
          value={start}
          onChange={(e) => {
            onStartChange?.(e.target.value);
            onPresetChange?.("custom");
          }}
        />
        <TextInput
          label="End"
          type="date"
          value={end}
          onChange={(e) => {
            onEndChange?.(e.target.value);
            onPresetChange?.("custom");
          }}
        />
        {showEmployee ? (
          <SelectInput
            label="Employee"
            value={userId}
            onChange={(e) => onUserIdChange?.(e.target.value)}
            options={[
              { value: "", label: "All team" },
              ...users.map((u) => ({
                value: u.id,
                label: u.name || u.email || u.id,
              })),
            ]}
          />
        ) : null}
        {showDepartment ? (
          <SelectInput
            label="Department"
            value={department}
            onChange={(e) => onDepartmentChange?.(e.target.value)}
            options={[
              { value: "", label: "All departments" },
              ...departments.map((d) => ({ value: d, label: d })),
            ]}
          />
        ) : null}
        <div className={cn("flex flex-wrap gap-2")}>
          {onApply ? (
            <Button
              type="button"
              variant="primary"
              disabled={applying}
              onClick={onApply}
            >
              {applying ? "Loading…" : applyLabel}
            </Button>
          ) : null}
          {extraActions}
        </div>
      </div>
    </div>
  );
}