import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { TextInput } from "../../components/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";
import { SectionLabel } from "../shared";
import type { ConvertToTaskPayload, TeamMember } from "./types";

export interface ConvertToTaskModalProps {
  open: boolean;
  pointText?: string;
  meetingTitle?: string;
  taskTitle: string;
  onTaskTitleChange: (value: string) => void;
  assigneeIds: string[];
  onToggleAssignee: (id: string) => void;
  dueDate: string;
  onDueDateChange: (value: string) => void;
  team: TeamMember[];
  submitting?: boolean;
  error?: string;
  onConfirm: (payload: ConvertToTaskPayload) => void;
  onCancel: () => void;
}

export function ConvertToTaskModal({
  open,
  pointText = "",
  meetingTitle = "",
  taskTitle,
  onTaskTitleChange,
  assigneeIds,
  onToggleAssignee,
  dueDate,
  onDueDateChange,
  team,
  submitting = false,
  error = "",
  onConfirm,
  onCancel,
}: ConvertToTaskModalProps) {
  const canCreate =
    Boolean(String(taskTitle || "").trim()) && assigneeIds.length > 0;

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title="Convert to task"
      description="Name the task and choose assignees."
      size="md"
      footer={
        <>
          <Button variant="secondary" disabled={submitting} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={submitting || !canCreate}
            onClick={() =>
              onConfirm({
                title: String(taskTitle || "").trim(),
                assigneeIds,
                dueDate,
              })
            }
          >
            {submitting ? "Creating…" : "Create task"}
          </Button>
        </>
      }
    >
      {meetingTitle ? (
        <p className="mb-3 text-xs text-kx-text-muted">
          From record: {meetingTitle}
        </p>
      ) : null}

      <div className="space-y-4">
        <TextInput
          label="Task title"
          value={taskTitle}
          onChange={(e) => onTaskTitleChange(e.target.value.slice(0, 200))}
          disabled={submitting}
          placeholder="Rename this task…"
        />
        {pointText && pointText !== taskTitle ? (
          <p className="text-[11px] text-kx-text-muted">
            Original point:{" "}
            <span className="text-kx-text">{pointText}</span>
          </p>
        ) : null}

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <SectionLabel>Assign to</SectionLabel>
            <span className="text-[11px] tabular-nums text-kx-text-muted">
              {assigneeIds.length} selected
            </span>
          </div>
          <div className="max-h-44 space-y-1 overflow-y-auto rounded-kx-lg border border-kx-border bg-kx-surface p-2">
            {team.length === 0 ? (
              <p className="px-1 py-2 text-xs text-kx-text-muted">
                No team members loaded.
              </p>
            ) : (
              team.map((u) => {
                const id = u.id;
                const on = assigneeIds.includes(id);
                const label = u.handle
                  ? `@${u.handle}`
                  : u.name || u.email || "User";
                return (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-kx-md px-2 py-1.5 text-sm transition ${
                      on
                        ? "bg-kx-accent-muted text-[var(--color-brand-primary)]"
                        : "text-kx-text hover:bg-kx-surface-raised"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      disabled={submitting}
                      onChange={() => onToggleAssignee(id)}
                      className="size-3.5 rounded border-kx-border"
                    />
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {label}
                    </span>
                  </label>
                );
              })
            )}
          </div>
        </div>

        <TextInput
          label="Due date (optional)"
          type="date"
          value={dueDate}
          onChange={(e) => onDueDateChange(e.target.value)}
          disabled={submitting}
        />

        {error ? <AlertBanner tone="error" title={error} /> : null}
      </div>
    </Modal>
  );
}