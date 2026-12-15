import { Card } from "../../components/Card";
import { EmptyState } from "../../components/EmptyState";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export interface WorkNoteItem {
  id: string;
  authorName: string;
  body: string;
  timeLabel: string;
}

export interface TodayWorkNotesViewProps {
  notes: WorkNoteItem[];
  onAdd?: () => void;
  className?: string;
}

export function TodayWorkNotesView({
  notes,
  onAdd,
  className,
}: TodayWorkNotesViewProps) {
  return (
    <Card
      className={cn(className)}
      title="Today's notes"
      description="Team updates for the current workday."
      actions={
        onAdd ? (
          <Button variant="soft" size="sm" onClick={onAdd}>
            Add note
          </Button>
        ) : undefined
      }
    >
      {notes.length === 0 ? (
        <EmptyState
          title="No notes yet"
          description="Share what you're working on today."
          action={
            onAdd ? (
              <Button variant="primary" size="sm" onClick={onAdd}>
                Write a note
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-3">
          {notes.map((n) => (
            <li
              key={n.id}
              className="rounded-kx-md border border-kx-border bg-kx-surface px-3 py-2"
            >
              <NoteMeta author={n.authorName} time={n.timeLabel} />
              <p className="mt-1 text-sm text-kx-text">{n.body}</p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function NoteMeta({ author, time }: { author: string; time: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 text-xs">
      <span className="font-semibold text-kx-text">{author}</span>
      <time className="text-kx-text-muted">{time}</time>
    </div>
  );
}