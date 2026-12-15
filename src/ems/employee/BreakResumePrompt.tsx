import { StillOnBreakModal } from "./StillOnBreakModal";

export interface BreakResumePromptProps {
  open: boolean;
  frozen?: boolean;
  loading?: boolean;
  error?: string;
  onStayOnBreak?: () => void;
  onContinueWork?: () => void;
}

/**
 * Presentational shell for the break-resume flow (no session listeners).
 */
export function BreakResumePrompt({
  open,
  frozen = true,
  loading,
  error,
  onStayOnBreak,
  onContinueWork,
}: BreakResumePromptProps) {
  return (
    <StillOnBreakModal
      open={open && frozen}
      loading={loading}
      error={error}
      onStayOnBreak={onStayOnBreak}
      onContinueWork={onContinueWork}
    />
  );
}