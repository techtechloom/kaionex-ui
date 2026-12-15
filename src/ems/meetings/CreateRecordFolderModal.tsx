import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { TextInput } from "../../components/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";

export interface CreateRecordFolderModalProps {
  open: boolean;
  name: string;
  onNameChange: (value: string) => void;
  submitting?: boolean;
  error?: string;
  localError?: string;
  nameTaken?: boolean;
  migrationSql?: string;
  onClose: () => void;
  onSubmit: () => void;
}

export function CreateRecordFolderModal({
  open,
  name,
  onNameChange,
  submitting = false,
  error = "",
  localError = "",
  nameTaken = false,
  migrationSql,
  onClose,
  onSubmit,
}: CreateRecordFolderModalProps) {
  const trimmed = name.trim();
  const canSave = Boolean(trimmed) && !nameTaken && !submitting;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create folder"
      description="Name the new folder."
      size="sm"
      footer={
        <>
          <Button variant="secondary" disabled={submitting} onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" disabled={!canSave} onClick={onSubmit}>
            {submitting ? "Creating…" : "Create folder"}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <TextInput
          label="Folder name"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          maxLength={80}
          placeholder="e.g. Hiring notes"
          autoFocus
        />
        {localError || error ? (
          <AlertBanner tone="error" title={localError || error} />
        ) : null}
        {nameTaken && trimmed && !localError ? (
          <p className="text-xs text-kx-text-muted">
            A folder named “{trimmed}” already exists.
          </p>
        ) : null}
        {migrationSql ? (
          <pre className="max-h-40 overflow-auto rounded-kx-md border border-kx-error/30 bg-kx-surface p-3 font-mono text-[11px] text-kx-text-muted">
            {migrationSql}
          </pre>
        ) : null}
      </div>
    </Modal>
  );
}