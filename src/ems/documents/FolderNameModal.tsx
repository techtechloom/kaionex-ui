import { useEffect, useState, type FormEvent } from "react";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { TextInput } from "../../components/FormInputs";
import { folderNameTaken, type FolderOption } from "./fileLibraryUtils";

export interface FolderNameModalProps {
  open: boolean;
  mode?: "create" | "rename";
  title?: string;
  description?: string;
  submitLabel?: string;
  submittingLabel?: string;
  initialName?: string;
  placeholder?: string;
  folders?: FolderOption[];
  exceptSlug?: string;
  submitting?: boolean;
  error?: string;
  migrationSql?: string;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

export function FolderNameModal({
  open,
  mode = "create",
  title,
  description,
  submitLabel,
  submittingLabel,
  initialName = "",
  placeholder = "e.g. Onboarding",
  folders = [],
  exceptSlug = "",
  submitting = false,
  error = "",
  migrationSql = "",
  onClose,
  onSubmit,
}: FolderNameModalProps) {
  const [name, setName] = useState("");
  const [localError, setLocalError] = useState("");
  const renaming = mode === "rename";

  useEffect(() => {
    if (!open) return;
    setName(initialName || "");
    setLocalError("");
  }, [open, initialName]);

  const trimmed = name.trim();
  const taken = folderNameTaken(trimmed, folders, exceptSlug);
  const unchanged =
    renaming && trimmed.toLowerCase() === String(initialName || "").trim().toLowerCase();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!trimmed) {
      setLocalError("Folder name is required");
      return;
    }
    if (trimmed && folderNameTaken(trimmed, folders, exceptSlug) && !unchanged) {
      const slugCheck = trimmed.toLowerCase() === "all";
      if (slugCheck) {
        setLocalError("Choose a different folder name");
        return;
      }
    }
    if (trimmed.toLowerCase() === "all") {
      setLocalError("Choose a different folder name");
      return;
    }
    if (taken && !unchanged) {
      setLocalError("A folder with this name already exists");
      return;
    }
    setLocalError("");
    onSubmit(trimmed);
  }

  const dialogTitle = title || (renaming ? "Rename folder" : "Create folder");
  const dialogDescription =
    description || (renaming ? "Rename this folder." : "Name the new folder.");
  const displayError = localError || error;

  return (
    <Modal
      open={open}
      onClose={submitting ? () => undefined : onClose}
      title={dialogTitle}
      description={dialogDescription}
      size="sm"
      closeOnOverlayClick={!submitting}
      footer={
        <>
          <Button type="button" variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="folder-name-form"
            loading={submitting}
            disabled={!trimmed || (taken && !unchanged)}
          >
            {submitting
              ? submittingLabel || (renaming ? "Saving…" : "Creating…")
              : submitLabel || (renaming ? "Save" : "Create folder")}
          </Button>
        </>
      }
    >
      <form id="folder-name-form" onSubmit={handleSubmit} className="space-y-3">
        <TextInput
          label="Folder name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setLocalError("");
          }}
          maxLength={80}
          autoFocus
          placeholder={placeholder}
          required
          error={displayError || undefined}
        />
        {taken && trimmed && !localError && !unchanged ? (
          <p className="text-xs text-kx-text-muted">
            A folder named “{trimmed}” already exists.
          </p>
        ) : null}
        {migrationSql ? (
          <pre className="max-h-40 overflow-auto rounded-kx-md border border-kx-error/30 bg-kx-surface p-3 font-mono text-[11px] text-kx-text">
            {migrationSql}
          </pre>
        ) : null}
      </form>
    </Modal>
  );
}