import { Modal } from "../../components/Modal";
import { Button } from "../../components/Button";
import { TextArea } from "../../components/FormInputs/FormInputs";

export interface EndWorkNoteModalProps {
  open: boolean;
  onClose: () => void;
  note?: string;
  onNoteChange?: (value: string) => void;
  onSubmit?: () => void;
  loading?: boolean;
}

export function EndWorkNoteModal({
  open,
  onClose,
  note = "",
  onNoteChange,
  onSubmit,
  loading,
}: EndWorkNoteModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="End work note"
      description="Optional summary before you end the session."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Skip
          </Button>
          <Button variant="primary" loading={loading} onClick={onSubmit}>
            Save & end
          </Button>
        </>
      }
    >
      <TextArea
        label="What did you accomplish?"
        rows={4}
        value={note}
        onChange={(e) => onNoteChange?.(e.target.value)}
        placeholder="Shipped feature X, cleared backlog…"
      />
    </Modal>
  );
}