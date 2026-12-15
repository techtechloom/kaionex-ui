import { Modal } from "../../components/Modal";
import { Button } from "../../components/Button";

export interface EmployeeBreakModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  loading?: boolean;
  minutesOptions?: number[];
  selectedMinutes?: number;
  onMinutesChange?: (minutes: number) => void;
}

export function EmployeeBreakModal({
  open,
  onClose,
  onConfirm,
  loading,
  minutesOptions = [15, 30, 45, 60],
  selectedMinutes = 15,
  onMinutesChange,
}: EmployeeBreakModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Take a break"
      description="Monitoring pauses while you are on break."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" loading={loading} onClick={onConfirm}>
            Start break
          </Button>
        </>
      }
    >
      <fieldset className="space-y-2">
        <legend className="text-xs font-medium text-kx-text-muted">
          Duration
        </legend>
        <div className="flex flex-wrap gap-2">
          {minutesOptions.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onMinutesChange?.(m)}
              className={
                selectedMinutes === m
                  ? "rounded-kx-md bg-kx-accent-muted px-3 py-1.5 text-sm font-medium text-[var(--color-brand-primary)]"
                  : "rounded-kx-md border border-kx-border px-3 py-1.5 text-sm text-kx-text hover:bg-kx-surface"
              }
            >
              {m} min
            </button>
          ))}
        </div>
      </fieldset>
    </Modal>
  );
}