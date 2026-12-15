import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { TextInput } from "../../components/FormInputs/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";
import { cn } from "../../utils/cn";

export interface ShiftAdjustmentPanelProps {
  startTime?: string;
  endTime?: string;
  onStartTimeChange?: (value: string) => void;
  onEndTimeChange?: (value: string) => void;
  reason?: string;
  onReasonChange?: (value: string) => void;
  onSubmit?: () => void;
  loading?: boolean;
  error?: string;
  className?: string;
}

export function ShiftAdjustmentPanel({
  startTime = "",
  endTime = "",
  onStartTimeChange,
  onEndTimeChange,
  reason = "",
  onReasonChange,
  onSubmit,
  loading,
  error,
  className,
}: ShiftAdjustmentPanelProps) {
  return (
    <Card
      className={cn(className)}
      title="Shift adjustment"
      description="Request a one-off schedule change."
      footer={
        <Button variant="primary" size="sm" loading={loading} onClick={onSubmit}>
          Submit request
        </Button>
      }
    >
      {error ? <AlertBanner tone="error" title={error} className="mb-3" /> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <TextInput
          label="Start"
          type="time"
          value={startTime}
          onChange={(e) => onStartTimeChange?.(e.target.value)}
        />
        <TextInput
          label="End"
          type="time"
          value={endTime}
          onChange={(e) => onEndTimeChange?.(e.target.value)}
        />
      </div>
      <TextInput
        className="mt-3"
        label="Reason"
        value={reason}
        onChange={(e) => onReasonChange?.(e.target.value)}
        placeholder="Why is this change needed?"
      />
    </Card>
  );
}