import { useMemo, useState } from "react";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export type PeriodPreset = "today" | "yesterday" | "week" | "custom";

export interface PeriodDatePickerProps {
  period: PeriodPreset;
  customYmd?: string;
  onChange: (payload: { period: PeriodPreset; customYmd?: string }) => void;
  variant?: "default" | "banner";
  className?: string;
}

const PRESETS: { id: PeriodPreset; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "week", label: "This week" },
  { id: "custom", label: "Custom" },
];

function periodLabel(period: PeriodPreset, customYmd?: string) {
  if (period === "week") return "This week";
  if (period === "yesterday") return "Yesterday";
  if (period === "custom" && customYmd) return customYmd;
  return "Today";
}

export function PeriodDatePicker({
  period,
  customYmd = "",
  onChange,
  variant = "default",
  className,
}: PeriodDatePickerProps) {
  const [open, setOpen] = useState(false);
  const summary = useMemo(() => periodLabel(period, customYmd), [period, customYmd]);

  return (
    <div className={cn("relative", className)}>
      <Button
        type="button"
        variant={variant === "banner" ? "outline" : "secondary"}
        size="sm"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        {summary}
      </Button>
      {open ? (
        <div
          role="listbox"
          className="absolute right-0 z-20 mt-1 min-w-[12rem] rounded-kx-lg border border-kx-border bg-kx-surface-raised p-2 shadow-kx-lg"
        >
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="option"
              aria-selected={period === p.id}
              className={cn(
                "flex w-full rounded-kx-sm px-2 py-1.5 text-left text-sm",
                period === p.id
                  ? "bg-kx-accent-muted font-medium text-[var(--color-brand-primary)]"
                  : "text-kx-text hover:bg-kx-surface",
              )}
              onClick={() => {
                onChange({ period: p.id, customYmd });
                setOpen(false);
              }}
            >
              {p.label}
            </button>
          ))}
          {period === "custom" ? (
            <input
              type="date"
              value={customYmd}
              onChange={(e) =>
                onChange({ period: "custom", customYmd: e.target.value })
              }
              className="mt-2 h-9 w-full rounded-kx-md border border-kx-border bg-kx-canvas px-2 text-sm"
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}