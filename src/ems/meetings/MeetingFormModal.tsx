import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { SelectInput, TextInput } from "../../components/FormInputs";
import { AlertBanner } from "../../components/AlertBanner";
import { SectionLabel } from "../shared";
import type { MeetingFormValues, TeamMember } from "./types";

export const VENUE_OPTIONS = [
  { value: "virtual", label: "Virtual" },
  { value: "physical", label: "Physical" },
] as const;

export const RECURRENCE_OPTIONS = [
  { value: "once", label: "Once" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
] as const;

export const WEEKDAY_OPTIONS = [
  { value: "0", label: "Sunday" },
  { value: "1", label: "Monday" },
  { value: "2", label: "Tuesday" },
  { value: "3", label: "Wednesday" },
  { value: "4", label: "Thursday" },
  { value: "5", label: "Friday" },
  { value: "6", label: "Saturday" },
] as const;

export interface MeetingFormModalProps {
  open: boolean;
  mode?: "create" | "edit";
  form: MeetingFormValues;
  onFormChange: (form: MeetingFormValues) => void;
  team: TeamMember[];
  submitting?: boolean;
  error?: string;
  localError?: string;
  onClose: () => void;
  onSubmit: () => void;
  onSaveDraft?: () => void;
  footerExtra?: ReactNode;
}

function isRecurring(recurrence: string) {
  return recurrence === "daily" || recurrence === "weekly" || recurrence === "monthly";
}

/** Presentational shell for calendar meeting create/edit (schedule + attendees). */
export function MeetingFormModal({
  open,
  mode = "create",
  form,
  onFormChange,
  team,
  submitting = false,
  error = "",
  localError = "",
  onClose,
  onSubmit,
  onSaveDraft,
  footerExtra,
}: MeetingFormModalProps) {
  const recurring = isRecurring(form.recurrence);

  function setField<K extends keyof MeetingFormValues>(
    key: K,
    value: MeetingFormValues[K],
  ) {
    onFormChange({ ...form, [key]: value });
  }

  function toggleAttendee(id: string) {
    const current = form.attendeeIds.map(String);
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    setField("attendeeIds", next);
  }

  const title = mode === "edit" ? "Edit meeting" : "New meeting";

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description="Schedule, venue, recurrence, and participants."
      size="lg"
      footer={
        <>
          {footerExtra}
          <Button variant="secondary" disabled={submitting} onClick={onClose}>
            Cancel
          </Button>
          {onSaveDraft ? (
            <Button variant="secondary" disabled={submitting} onClick={onSaveDraft}>
              Save draft
            </Button>
          ) : null}
          <Button variant="primary" disabled={submitting} onClick={onSubmit}>
            {submitting ? "Saving…" : mode === "edit" ? "Save changes" : "Create meeting"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {error || localError ? (
          <AlertBanner
            tone="error"
            title={localError || error}
          />
        ) : null}

        <TextInput
          label="Title"
          value={form.title}
          onChange={(e) => setField("title", e.target.value)}
          placeholder="Team standup"
          disabled={submitting}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <SelectInput
            label="Venue"
            value={form.venueType}
            onChange={(e) =>
              setField("venueType", e.target.value as MeetingFormValues["venueType"])
            }
            disabled={submitting}
            options={[...VENUE_OPTIONS]}
          />

          <SelectInput
            label="Recurrence"
            value={form.recurrence}
            onChange={(e) => setField("recurrence", e.target.value)}
            disabled={submitting}
            options={[...RECURRENCE_OPTIONS]}
          />
        </div>

        {!recurring ? (
          <TextInput
            label="Date & time"
            type="datetime-local"
            value={form.meetingAtLocal}
            onChange={(e) => setField("meetingAtLocal", e.target.value)}
            disabled={submitting}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            <TextInput
              label="Time"
              type="time"
              value={form.timeLocal}
              onChange={(e) => setField("timeLocal", e.target.value)}
              disabled={submitting}
            />
            {form.recurrence === "weekly" ? (
              <SelectInput
                label="Weekday"
                value={form.weekday}
                onChange={(e) => setField("weekday", e.target.value)}
                disabled={submitting}
                options={[...WEEKDAY_OPTIONS]}
              />
            ) : null}
            {form.recurrence === "monthly" ? (
              <TextInput
                label="Day of month"
                type="number"
                min={1}
                max={31}
                value={form.dayOfMonth}
                onChange={(e) => setField("dayOfMonth", e.target.value)}
                disabled={submitting}
              />
            ) : null}
          </div>
        )}

        {form.venueType === "virtual" ? (
          <TextInput
            label="Meeting URL"
            value={form.url}
            onChange={(e) => setField("url", e.target.value)}
            placeholder="https://…"
            disabled={submitting}
          />
        ) : (
          <TextInput
            label="Location"
            value={form.place}
            onChange={(e) => setField("place", e.target.value)}
            disabled={submitting}
          />
        )}

        <div className="space-y-2">
          <SectionLabel>Participants</SectionLabel>
          <div className="flex max-h-40 flex-wrap gap-2 overflow-y-auto rounded-kx-lg border border-kx-border p-2">
            {team.length === 0 ? (
              <p className="text-xs text-kx-text-muted">No team members.</p>
            ) : (
              team.map((u) => {
                const id = u.id;
                const selected = form.attendeeIds.includes(id);
                return (
                  <Button
                    key={id}
                    type="button"
                    size="sm"
                    variant={selected ? "soft" : "secondary"}
                    disabled={submitting}
                    onClick={() => toggleAttendee(id)}
                  >
                    {u.name || u.email || id}
                  </Button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}