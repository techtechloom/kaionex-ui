import { cn } from "../../utils/cn";

export interface ProjectOption {
  id: string;
  name: string;
}

export interface ProjectSelectProps {
  projects: ProjectOption[];
  value: string;
  onChange: (projectId: string) => void;
  label?: string;
  placeholder?: string;
  allowAll?: boolean;
  allLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function ProjectSelect({
  projects,
  value,
  onChange,
  label = "Project",
  placeholder = "Select project",
  allowAll = false,
  allLabel = "All projects",
  disabled,
  className,
}: ProjectSelectProps) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="text-xs font-medium text-kx-text-muted">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 text-sm text-kx-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring"
      >
        {!value ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {allowAll ? <option value="ALL">{allLabel}</option> : null}
        {projects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </label>
  );
}