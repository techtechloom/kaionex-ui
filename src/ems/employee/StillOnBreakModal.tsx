import { Modal } from "../../components/Modal";
import { Button } from "../../components/Button";
import { AlertBanner } from "../../components/AlertBanner";

export interface StillOnBreakModalProps {
  open: boolean;
  loading?: boolean;
  error?: string;
  onStayOnBreak?: () => void;
  onContinueWork?: () => void;
}

export function StillOnBreakModal({
  open,
  loading,
  error,
  onStayOnBreak,
  onContinueWork,
}: StillOnBreakModalProps) {
  return (
    <Modal
      open={open}
      onClose={() => onStayOnBreak?.()}
      title="Still on break?"
      description="You paused monitoring. Resume work or stay on break?"
      data-break-resume-prompt
      footer={
        <>
          <Button
            variant="secondary"
            disabled={loading}
            onClick={onStayOnBreak}
          >
            Stay on break
          </Button>
          <Button variant="primary" loading={loading} onClick={onContinueWork}>
            Resume work
          </Button>
        </>
      }
    >
      {error ? <AlertBanner tone="error" title={error} /> : null}
    </Modal>
  );
}