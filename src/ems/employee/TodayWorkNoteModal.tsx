import { Modal } from "../../components/Modal";
import { Button } from "../../components/Button";
import { TextArea } from "../../components/FormInputs/FormInputs";

export interface TodayWorkNoteModalProps {
  open: boolean;
  onClose: () => void;
  note?: string;
  onNoteChange?: (value: string) => void;
  onSubmit?: () => void;
  loading?: boolean;
}

export function TodayWorkNoteModal({
  open,
  onClose,
  note = "",
  onNoteChange,
  onSubmit,
  loading,
}: TodayWorkNoteModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Today's work note"
      description="Capture plans or blockers for today."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" loading={loading} onClick={onSubmit}>
            Save note
          </Button>
        </>
      }
    >
      <TextArea
        label="Note"
        rows={5}
        value={note}
        onChange={(e) => onNoteChange?.(e.target.value)}
        placeholder="Focus for today…"
      />
    </Modal>
  );
}