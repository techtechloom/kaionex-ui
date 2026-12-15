import { cn } from "../../utils/cn";
import { CREATE_CHAT_STEP_LABELS } from "./chatConstants";

export interface StepIndicatorProps {
  step: number;
  labels?: readonly string[];
}

export function StepIndicator({
  step,
  labels = CREATE_CHAT_STEP_LABELS,
}: StepIndicatorProps) {
  return (
    <nav aria-label="Create group steps" className="flex items-center justify-center gap-2">
      {labels.map((label, i) => {
        const n = i + 1;
        const active = step === n;
        const done = step > n;
        return (
          <div key={label} className="flex items-center gap-2">
            {i > 0 ? (
              <span
                className={cn(
                  "hidden h-px w-6 sm:block",
                  done || active
                    ? "bg-[var(--color-brand-primary)]/60"
                    : "bg-kx-border",
                )}
                aria-hidden
              />
            ) : null}
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full text-[11px] font-bold",
                  active
                    ? "bg-[var(--color-brand-primary)] text-white"
                    : done
                      ? "bg-kx-accent-muted text-[var(--color-brand-primary)]"
                      : "bg-kx-surface text-kx-text-muted",
                )}
                aria-current={active ? "step" : undefined}
              >
                {n}
              </span>
              <span
                className={cn(
                  "text-[11px] font-semibold",
                  active ? "text-kx-text" : "text-kx-text-muted",
                )}
              >
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </nav>
  );
}