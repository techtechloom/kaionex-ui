import type { ReactNode } from "react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export interface OnboardingStep {
  id: string;
  label: string;
  done?: boolean;
}

export interface EmployeeOnboardingGateProps {
  open?: boolean;
  steps: OnboardingStep[];
  currentStepId?: string;
  onContinue?: () => void;
  onSkip?: () => void;
  children?: ReactNode;
  className?: string;
}

export function EmployeeOnboardingGate({
  open = true,
  steps,
  currentStepId,
  onContinue,
  onSkip,
  children,
  className,
}: EmployeeOnboardingGateProps) {
  if (!open) return <>{children}</>;

  const current = steps.find((s) => s.id === currentStepId) ?? steps[0];
  const doneCount = steps.filter((s) => s.done).length;

  return (
    <div className={cn("space-y-4", className)}>
      <Card
        title="Welcome — quick setup"
        description={`${doneCount} of ${steps.length} steps complete`}
        footer={
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="sm" onClick={onContinue}>
              {current ? `Continue: ${current.label}` : "Continue"}
            </Button>
            {onSkip ? (
              <Button variant="ghost" size="sm" onClick={onSkip}>
                Skip for now
              </Button>
            ) : null}
          </div>
        }
      >
        <ol className="space-y-2">
          {steps.map((step, i) => (
            <li
              key={step.id}
              className={cn(
                "flex items-center gap-2 text-sm",
                step.done ? "text-kx-success" : "text-kx-text",
              )}
            >
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full text-xs font-bold",
                  step.done
                    ? "bg-kx-success text-white"
                    : step.id === current?.id
                      ? "bg-kx-accent-muted text-[var(--color-brand-primary)]"
                      : "bg-kx-surface text-kx-text-muted",
                )}
              >
                {step.done ? "✓" : i + 1}
              </span>
              {step.label}
            </li>
          ))}
        </ol>
      </Card>
      {children}
    </div>
  );
}