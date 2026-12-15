import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { SelectInput, TextArea, TextInput } from "../../components/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";
import type { LabeledOption, RecordLinkFormValues } from "./types";

export interface RecordLinkModalProps {
  open: boolean;
  isEdit?: boolean;
  values: RecordLinkFormValues;
  onValuesChange: (values: RecordLinkFormValues) => void;
  folders: LabeledOption[];
  submitting?: boolean;
  error?: string;
  urlInvalid?: boolean;
  onClose: () => void;
  onSubmit: () => void;
  createFolderSlot?: ReactNode;
}

export function RecordLinkModal({
  open,
  isEdit = false,
  values,
  onValuesChange,
  folders,
  submitting = false,
  error = "",
  urlInvalid = false,
  onClose,
  onSubmit,
  createFolderSlot,
}: RecordLinkModalProps) {
  function patch(partial: Partial<RecordLinkFormValues>) {
    onValuesChange({ ...values, ...partial });
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit Drive link" : "Add Drive link"}
      description="Opens in a new tab — files are not imported."
      size="md"
      footer={
        <>
          <Button variant="secondary" disabled={submitting} onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={submitting || urlInvalid || !values.url.trim()}
            onClick={onSubmit}
          >
            {submitting ? "Saving…" : isEdit ? "Save changes" : "Add link"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <TextInput
          label="Title (optional)"
          value={values.title}
          onChange={(e) => patch({ title: e.target.value })}
          maxLength={200}
          placeholder="Defaults from the URL"
          autoFocus
        />

        <SelectInput
          label="Folder"
          value={values.folder}
          onChange={(e) => patch({ folder: e.target.value })}
          options={[
            { value: "", label: "Unfiled" },
            ...folders.map((f) => ({ value: f.key, label: f.label })),
          ]}
        />

        {createFolderSlot}

        <TextArea
          label="Notes (optional)"
          value={values.description}
          onChange={(e) => patch({ description: e.target.value })}
          maxLength={4000}
          rows={3}
        />

        <TextInput
          label="Link"
          value={values.url}
          onChange={(e) => patch({ url: e.target.value })}
          placeholder="https://drive.google.com/…"
          inputMode="url"
          autoComplete="url"
          error={urlInvalid ? "Enter a valid https:// URL." : undefined}
        />

        {error ? <AlertBanner tone="error" title={error} /> : null}
      </div>
    </Modal>
  );
}