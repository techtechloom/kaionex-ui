import { Button } from "../../components/Button";
import { TextInput } from "../../components/FormInputs";
import { SectionLabel } from "../shared";
import type { MeetingDraft } from "./types";

export interface DiscussionPointsListProps {
  points?: string[];
  draftId?: string;
  readOnly?: boolean;
  busyPoint?: string;
  onChange: (points: string[]) => void;
  onConvertPointToTask?: (
    draft: MeetingDraft | undefined,
    index: number,
    point: string,
  ) => void;
  draft?: MeetingDraft;
}

export function DiscussionPointsList({
  points = [""],
  draftId = "new",
  readOnly = false,
  busyPoint = "",
  onChange,
  onConvertPointToTask,
  draft,
}: DiscussionPointsListProps) {
  const list = Array.isArray(points) && points.length ? points : [""];

  function setPoint(index: number, value: string) {
    onChange(list.map((p, i) => (i === index ? value : p)));
  }

  function addPoint() {
    if (list.length >= 20) return;
    onChange([...list, ""]);
  }

  function removePoint(index: number) {
    onChange(list.length <= 1 ? [""] : list.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <SectionLabel>Discussion points &amp; action items</SectionLabel>
        {!readOnly ? (
          <Button variant="ghost" size="sm" type="button" onClick={addPoint}>
            + Add point
          </Button>
        ) : null}
      </div>

      <div className="space-y-2">
        {list.map((point, index) => {
          const hasText = Boolean(String(point || "").trim());
          const pointKey = `${draftId}:${index}`;
          return (
            <div
              key={`pt-${index}`}
              className="flex flex-col gap-2 rounded-kx-lg border border-kx-border bg-kx-surface p-2 sm:flex-row sm:items-center"
            >
              <TextInput
                value={point}
                onChange={(e) => setPoint(index, e.target.value)}
                disabled={readOnly}
                placeholder={`Point ${index + 1}`}
                className="min-w-0 flex-1"
              />
              <div className="flex shrink-0 items-center gap-1.5">
                {hasText && onConvertPointToTask ? (
                  <Button
                    type="button"
                    variant="soft"
                    size="sm"
                    disabled={busyPoint === pointKey || readOnly}
                    onClick={() => onConvertPointToTask(draft, index, point)}
                    title="Push this item to the Tasks / Kanban board"
                  >
                    Convert to task
                  </Button>
                ) : null}
                {!readOnly ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Remove point"
                    onClick={() => removePoint(index)}
                  >
                    ×
                  </Button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}