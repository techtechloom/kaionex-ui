import { Button } from "../../components/Button";
import { TextInput } from "../../components/FormInputs/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";
import { cn } from "../../utils/cn";

export interface WaitingOnUser {
  id: string;
  name: string;
}

export interface TaskWaitingOnValue {
  userId: string;
  note: string;
}

export interface TaskWaitingOnProps {
  users: WaitingOnUser[];
  value?: TaskWaitingOnValue | null;
  editable?: boolean;
  busy?: boolean;
  error?: string;
  draftUserId?: string;
  draftNote?: string;
  onDraftUserIdChange?: (id: string) => void;
  onDraftNoteChange?: (note: string) => void;
  onSave?: () => void;
  onClear?: () => void;
  className?: string;
}

export function TaskWaitingOn({
  users,
  value,
  editable = false,
  busy,
  error,
  draftUserId = "",
  draftNote = "",
  onDraftUserIdChange,
  onDraftNoteChange,
  onSave,
  onClear,
  className,
}: TaskWaitingOnProps) {
  const person = users.find((u) => u.id === value?.userId);

  return (
    <section
      className={cn(
        "mt-4 rounded-kx-xl border border-kx-border p-3",
        className,
      )}
    >
      <h3 className="text-sm font-semibold text-kx-text">Waiting on</h3>
      {value ? (
        <p className="mt-1 text-xs text-kx-text-muted">
          {person?.name ?? "Team member"}: {value.note}
        </p>
      ) : (
        <p className="mt-1 text-xs text-kx-text-muted">
          Choose a teammate and explain what you need. They receive a
          notification.
        </p>
      )}
      {error ? <AlertBanner tone="error" title={error} className="mt-2" /> : null}
      {editable ? (
        <div className="mt-2 space-y-2">
          <label className="block space-y-1">
            <span className="text-xs text-kx-text-muted">Teammate</span>
            <select
              value={draftUserId}
              onChange={(e) => onDraftUserIdChange?.(e.target.value)}
              className="h-9 w-full rounded-kx-md border border-kx-border bg-kx-surface-raised px-2 text-sm"
            >
              <option value="">Select…</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </label>
          <TextInput
            label="Note"
            value={draftNote}
            onChange={(e) => onDraftNoteChange?.(e.target.value)}
            placeholder="What do you need from them?"
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="sm" loading={busy} onClick={onSave}>
              Save
            </Button>
            {value ? (
              <Button variant="ghost" size="sm" disabled={busy} onClick={onClear}>
                Clear
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}