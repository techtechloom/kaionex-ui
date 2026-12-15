import { Modal } from "../../components/Modal";
import { Button } from "../../components/Button";
import { TextInput } from "../../components/FormInputs/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";

export interface BeaconTriggerModalProps {
  open: boolean;
  onClose: () => void;
  employeeName?: string;
  reason?: string;
  onReasonChange?: (value: string) => void;
  onSubmit?: () => void;
  loading?: boolean;
  error?: string;
}

export function BeaconTriggerModal({
  open,
  onClose,
  employeeName,
  reason = "",
  onReasonChange,
  onSubmit,
  loading,
  error,
}: BeaconTriggerModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Send beacon"
      description={
        employeeName
          ? `Notify ${employeeName} that you need their attention.`
          : "Notify a teammate that you need their attention."
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" loading={loading} onClick={onSubmit}>
            Send beacon
          </Button>
        </>
      }
    >
      {error ? <AlertBanner tone="error" title={error} className="mb-3" /> : null}
      <TextInput
        label="Reason (optional)"
        value={reason}
        onChange={(e) => onReasonChange?.(e.target.value)}
        placeholder="What do you need?"
      />
    </Modal>
  );
}