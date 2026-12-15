import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { StatusChip } from "../../components/StatusChip";
import { cn } from "../../utils/cn";

export type MonitoringState = "active" | "frozen" | "ended";

export interface MonitorControlsProps {
  state: MonitoringState;
  onStart?: () => void;
  onBreak?: () => void;
  onResume?: () => void;
  onEnd?: () => void;
  loading?: boolean;
  className?: string;
}

const stateTone: Record<MonitoringState, "success" | "warning" | "inactive"> = {
  active: "success",
  frozen: "warning",
  ended: "inactive",
};

const stateLabel: Record<MonitoringState, string> = {
  active: "Working",
  frozen: "On break",
  ended: "Ended",
};

export function MonitorControls({
  state,
  onStart,
  onBreak,
  onResume,
  onEnd,
  loading,
  className,
}: MonitorControlsProps) {
  return (
    <Card
      className={cn(className)}
      title="Session"
      description="Start, break, resume, or end work monitoring."
      actions={
        <StatusChip label={stateLabel[state]} tone={stateTone[state]} dot />
      }
      data-session-controls
    >
      <div className="flex flex-wrap gap-2">
        {state === "ended" ? (
          <Button variant="primary" size="sm" loading={loading} onClick={onStart}>
            Start work
          </Button>
        ) : null}
        {state === "active" ? (
          <>
            <Button variant="secondary" size="sm" loading={loading} onClick={onBreak}>
              Break
            </Button>
            <Button variant="danger" size="sm" loading={loading} onClick={onEnd}>
              End work
            </Button>
          </>
        ) : null}
        {state === "frozen" ? (
          <>
            <Button variant="primary" size="sm" loading={loading} onClick={onResume}>
              Resume
            </Button>
            <Button variant="danger" size="sm" loading={loading} onClick={onEnd}>
              End work
            </Button>
          </>
        ) : null}
      </div>
    </Card>
  );
}