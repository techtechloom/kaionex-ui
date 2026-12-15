import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../../components/Button";
import { SelectInput, TextArea, TextInput } from "../../components/FormInputs";
import { SectionLabel } from "../shared";
import {
  DiscussionPointsList,
  type DiscussionPointsListProps,
} from "./DiscussionPointsList";
import type { LabeledOption, MeetingDraft, TeamMember } from "./types";

export interface MeetingDetailPanelProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  draft: MeetingDraft;
  onChange: (draft: MeetingDraft) => void;
  team?: TeamMember[];
  types?: LabeledOption[];
  unfiledLabel?: string;
  submitting?: boolean;
  onBack?: () => void;
  onDiscard?: () => void;
  onSaveDraft?: () => void;
  onSaveMeeting?: () => void;
  onDelete?: () => void;
  canDelete?: boolean;
  readOnly?: boolean;
  asModal?: boolean;
  saveRequiresApproval?: boolean;
  onConvertPointToTask?: DiscussionPointsListProps["onConvertPointToTask"];
  reportSlot?: ReactNode;
  discussionSlot?: ReactNode;
}

const DEFAULT_DRAFT: MeetingDraft = {
  id: null,
  title: "",
  meetingType: "",
  meetingAt: "",
  notes: "",
  attendeeIds: [],
  isDraft: true,
  isNew: true,
};

export function MeetingDetailPanel({
  draft,
  onChange,
  team = [],
  types = [],
  unfiledLabel = "Unfiled",
  submitting = false,
  onBack,
  onDiscard,
  onSaveDraft,
  onSaveMeeting,
  onDelete,
  canDelete = false,
  readOnly = false,
  asModal = false,
  saveRequiresApproval = false,
  onConvertPointToTask,
  reportSlot,
  discussionSlot,
  className,
  ...rest
}: MeetingDetailPanelProps) {
  const activeDraft = draft ?? DEFAULT_DRAFT;

  function patch(partial: Partial<MeetingDraft>) {
    onChange({ ...activeDraft, ...partial });
  }

  function toggleAttendee(id: string) {
    const current = Array.isArray(activeDraft.attendeeIds)
      ? activeDraft.attendeeIds
      : [];
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    patch({ attendeeIds: next });
  }

  const saveLabel = submitting
    ? saveRequiresApproval
      ? "Submitting…"
      : "Saving…"
    : saveRequiresApproval
      ? "Submit for approval"
      : "Save record";

  return (
    <div
      className={cn(
        "flex min-h-0 min-w-0 flex-1 flex-col",
        asModal ? "bg-kx-surface-raised" : "bg-kx-surface",
        className,
      )}
      {...rest}
    >
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
        <div className="mx-auto w-full max-w-2xl space-y-5">
          {asModal ? (
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-kx-text">
                  {activeDraft.isNew ? "New record" : "Edit record"}
                </h2>
                <p className="mt-1 text-sm text-kx-text-muted">
                  Fill date, attendees, notes, and attachments.
                </p>
              </div>
              {onBack ? (
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Close"
                  onClick={onBack}
                >
                  ×
                </Button>
              ) : null}
            </div>
          ) : (
            <>
              {onBack ? (
                <Button variant="primary" size="sm" onClick={onBack}>
                  ← Back to overview
                </Button>
              ) : null}
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-kx-text">
                  {activeDraft.isNew ? "New record" : "Edit record"}
                </h2>
                <p className="mt-1 text-sm text-kx-text-muted">
                  Fill date, attendees, notes, and attachments.
                </p>
              </div>
            </>
          )}

          <TextInput
            label={<SectionLabel>Title</SectionLabel>}
            value={activeDraft.title}
            onChange={(e) => patch({ title: e.target.value })}
            disabled={readOnly}
            placeholder="Optional — defaults from the date"
          />

          <SelectInput
            label={<SectionLabel>Folder</SectionLabel>}
            value={activeDraft.meetingType || ""}
            onChange={(e) => patch({ meetingType: e.target.value })}
            disabled={readOnly}
            options={[
              { value: "", label: unfiledLabel },
              ...types.map((t) => ({ value: t.key, label: t.label })),
            ]}
          />

          <TextInput
            label={<SectionLabel>Date</SectionLabel>}
            type="datetime-local"
            value={activeDraft.meetingAt}
            onChange={(e) => patch({ meetingAt: e.target.value })}
            disabled={readOnly}
          />

          <div className="space-y-2">
            <SectionLabel>Attendances</SectionLabel>
            <div className="flex max-h-44 flex-wrap gap-2 overflow-y-auto rounded-kx-lg border border-kx-border bg-kx-surface-raised p-2.5">
              {team.length === 0 ? (
                <p className="px-1 text-xs text-kx-text-muted">
                  No team members available.
                </p>
              ) : (
                team.map((u) => {
                  const id = u.id;
                  const on = (
                    Array.isArray(activeDraft.attendeeIds)
                      ? activeDraft.attendeeIds
                      : []
                  ).includes(id);
                  const label = u.handle
                    ? `@${u.handle}`
                    : u.name || u.email || "User";
                  return (
                    <Button
                      key={id}
                      type="button"
                      size="sm"
                      variant={on ? "soft" : "secondary"}
                      disabled={readOnly}
                      onClick={() => toggleAttendee(id)}
                    >
                      {label}
                    </Button>
                  );
                })
              )}
            </div>
          </div>

          <TextArea
            label={<SectionLabel>Notes</SectionLabel>}
            value={activeDraft.notes}
            onChange={(e) => patch({ notes: e.target.value })}
            disabled={readOnly}
            rows={4}
            placeholder="What happened, decisions, follow-ups…"
          />

          {discussionSlot ??
            (activeDraft.discussionPoints ? (
              <DiscussionPointsList
                points={activeDraft.discussionPoints}
                draftId={activeDraft.id ?? "new"}
                readOnly={readOnly}
                draft={activeDraft}
                onChange={(points) => patch({ discussionPoints: points })}
                onConvertPointToTask={onConvertPointToTask}
              />
            ) : null)}

          {reportSlot}

          <p className="text-xs text-kx-text-muted">
            Use Add Drive link in Records to attach a document.
          </p>
        </div>
      </div>

      {!readOnly ? (
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-kx-border bg-kx-surface-raised px-4 py-3 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {onDiscard ? (
              <Button
                variant="secondary"
                size="sm"
                disabled={submitting}
                onClick={onDiscard}
              >
                Discard
              </Button>
            ) : null}
            {canDelete && onDelete ? (
              <Button
                variant="danger"
                size="sm"
                disabled={submitting}
                onClick={onDelete}
              >
                Delete
              </Button>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {onSaveDraft ? (
              <Button
                variant="secondary"
                size="sm"
                disabled={submitting}
                onClick={onSaveDraft}
              >
                Save draft
              </Button>
            ) : null}
            {onSaveMeeting ? (
              <Button
                variant="primary"
                size="sm"
                disabled={submitting}
                onClick={onSaveMeeting}
              >
                {saveLabel}
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}