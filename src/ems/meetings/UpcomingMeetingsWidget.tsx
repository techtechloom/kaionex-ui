import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import { Avatar } from "../../components/Avatar";
import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { Spinner } from "../../components/Spinner";
import type { UpcomingMeetingItem } from "./types";

export interface UpcomingMeetingsWidgetProps extends HTMLAttributes<HTMLElement> {
  items: UpcomingMeetingItem[];
  loading?: boolean;
  limit?: number;
  title?: string;
  linkLabel?: string;
  onViewAll?: () => void;
  compact?: boolean;
}

function MeetingPeopleRow({
  item,
  maxAvatars = 4,
}: {
  item: UpcomingMeetingItem;
  maxAvatars?: number;
}) {
  const shown = item.attendees.slice(0, maxAvatars);
  const extra = Math.max(0, item.attendees.length - shown.length);
  return (
    <div className="mt-2 flex items-center gap-2">
      {item.attendees.length ? (
        <div className="flex items-center -space-x-1.5">
          {shown.map((u) => (
            <Avatar
              key={u.id}
              name={u.name || u.email || "Guest"}
              src={u.profilePhoto}
              size="xs"
              className="ring-2 ring-kx-surface-raised"
            />
          ))}
          {extra > 0 ? (
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-kx-inactive-muted text-[9px] font-bold text-kx-text-muted ring-2 ring-kx-surface-raised">
              +{extra}
            </span>
          ) : null}
        </div>
      ) : null}
      <p className="min-w-0 truncate text-[11px] text-kx-text-muted">
        {item.joiningLabel}
      </p>
    </div>
  );
}

function MeetingVenueMeta({ item }: { item: UpcomingMeetingItem }) {
  const isVirtual = item.venueType === "virtual";
  return (
    <div className="mt-1 space-y-0.5 text-[11px] text-kx-text-muted">
      <p>
        <span className="font-medium text-kx-text">
          {isVirtual ? "Virtual" : "Physical"}
        </span>
        {item.recurrenceLabel ? (
          <span> · {item.recurrenceLabel}</span>
        ) : null}
      </p>
      {item.venueDetail ? (
        <p className="truncate text-kx-text-muted">{item.venueDetail}</p>
      ) : null}
    </div>
  );
}

export function UpcomingMeetingsWidget({
  items,
  loading = false,
  title = "Upcoming meetings",
  linkLabel = "View all",
  onViewAll,
  compact = false,
  className,
  ...rest
}: UpcomingMeetingsWidgetProps) {
  return (
    <section
      className={cn(
        "rounded-kx-xl border border-kx-border bg-kx-surface-raised shadow-kx-sm",
        compact ? "p-3.5" : "p-4",
        className,
      )}
      {...rest}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-base"
            aria-hidden
          >
            📅
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-kx-text">
              {title}
            </h2>
            <p className="text-[11px] text-kx-text-muted">
              {loading ? "Loading…" : `${items.length} upcoming`}
            </p>
          </div>
        </div>
        {onViewAll ? (
          <Button variant="link" size="sm" onClick={onViewAll}>
            {linkLabel}
          </Button>
        ) : null}
      </div>

      {loading ? (
        <Spinner label="Loading meetings" className="min-h-[8rem]" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No upcoming meetings"
          description="Scheduled meetings will appear here."
          className="border-solid py-6"
        />
      ) : (
        <ul className="space-y-2">
          {items.map((m) => (
            <li
              key={m.id}
              className="rounded-kx-lg border border-kx-border bg-kx-surface px-3 py-2.5"
            >
              <p className="truncate text-sm font-medium text-kx-text">
                {m.title}
              </p>
              <p className="mt-0.5 text-[11px] text-kx-text-muted">{m.whenLabel}</p>
              <MeetingVenueMeta item={m} />
              <MeetingPeopleRow
                item={m}
                maxAvatars={compact ? 3 : 4}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}