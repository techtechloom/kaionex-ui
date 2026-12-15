import { cn } from "../../utils/cn";

export interface PositionOption {
  id: string;
  label: string;
}

export interface EmployeePositionSelectorProps {
  options: PositionOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function EmployeePositionSelector({
  options,
  value,
  onChange,
  label = "Position",
  disabled,
  className,
}: EmployeePositionSelectorProps) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="text-xs font-medium text-kx-text-muted">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 text-sm text-kx-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring"
      >
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}