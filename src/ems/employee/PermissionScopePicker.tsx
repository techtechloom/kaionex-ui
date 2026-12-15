import { cn } from "../../utils/cn";
import { StatusChip } from "../../components/StatusChip";

export type PermissionScope = "self" | "team" | "organization";

export interface PermissionScopePickerProps {
  value: PermissionScope;
  onChange: (scope: PermissionScope) => void;
  disabledScopes?: PermissionScope[];
  className?: string;
}

const SCOPES: { id: PermissionScope; label: string; hint: string }[] = [
  { id: "self", label: "Just me", hint: "Your own records only" },
  { id: "team", label: "My team", hint: "Direct reports and peers" },
  { id: "organization", label: "Everyone", hint: "Full organization" },
];

export function PermissionScopePicker({
  value,
  onChange,
  disabledScopes = [],
  className,
}: PermissionScopePickerProps) {
  return (
    <fieldset className={cn("space-y-2", className)}>
      <legend className="text-xs font-medium text-kx-text-muted">
        Report scope
      </legend>
      <div className="flex flex-wrap gap-2">
        {SCOPES.map((scope) => {
          const disabled = disabledScopes.includes(scope.id);
          const active = value === scope.id;
          return (
            <button
              key={scope.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(scope.id)}
              className={cn(
                "flex min-w-[7rem] flex-col items-start rounded-kx-lg border px-3 py-2 text-left transition-colors",
                active
                  ? "border-[var(--color-brand-primary)] bg-kx-accent-muted"
                  : "border-kx-border bg-kx-surface-raised hover:border-kx-border-strong",
                disabled && "pointer-events-none opacity-50",
              )}
            >
              <span className="text-sm font-medium text-kx-text">
                {scope.label}
              </span>
              <span className="text-[11px] text-kx-text-muted">{scope.hint}</span>
              {active ? (
                <StatusChip label="Active" tone="success" className="mt-1" />
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}