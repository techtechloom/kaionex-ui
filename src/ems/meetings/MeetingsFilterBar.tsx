import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../../components/Button";
import { SelectInput, TextInput } from "../../components/FormInputs";
import type { LabeledOption } from "./types";

export interface MeetingsFilterBarProps extends HTMLAttributes<HTMLDivElement> {
  query: string;
  onQueryChange: (value: string) => void;
  type: string;
  onTypeChange: (value: string) => void;
  from: string;
  onFromChange: (value: string) => void;
  to: string;
  onToChange: (value: string) => void;
  types: LabeledOption[];
  onNewMeeting?: () => void;
  hideNew?: boolean;
  onOverview?: () => void;
  showOverviewButton?: boolean;
}

export function MeetingsFilterBar({
  query,
  onQueryChange,
  type,
  onTypeChange,
  from,
  onFromChange,
  to,
  onToChange,
  types,
  onNewMeeting,
  hideNew = false,
  onOverview,
  showOverviewButton = false,
  className,
  ...rest
}: MeetingsFilterBarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col gap-3 border-b border-kx-border bg-kx-surface px-3 py-3 sm:px-4",
        className,
      )}
      {...rest}
    >
      <div className="flex flex-wrap items-end gap-2">
        <TextInput
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search title, notes, points…"
          aria-label="Search records"
          className="min-w-[12rem] flex-1"
        />

        <SelectInput
          value={type}
          onChange={(e) => onTypeChange(e.target.value)}
          aria-label="Record type"
          className="w-auto min-w-[9rem]"
          options={[
            { value: "", label: "All types" },
            ...types.map((t) => ({ value: t.key, label: t.label })),
          ]}
        />

        <label className="inline-flex items-center gap-1.5 rounded-kx-md border border-kx-border bg-kx-surface-raised px-2 py-2 text-xs text-kx-text-muted">
          <span className="sr-only sm:not-sr-only sm:inline">From</span>
          <input
            type="date"
            value={from}
            onChange={(e) => onFromChange(e.target.value)}
            className="bg-transparent text-sm text-kx-text outline-none"
            aria-label="From date"
          />
        </label>

        <label className="inline-flex items-center gap-1.5 rounded-kx-md border border-kx-border bg-kx-surface-raised px-2 py-2 text-xs text-kx-text-muted">
          <span className="sr-only sm:not-sr-only sm:inline">To</span>
          <input
            type="date"
            value={to}
            onChange={(e) => onToChange(e.target.value)}
            className="bg-transparent text-sm text-kx-text outline-none"
            aria-label="To date"
          />
        </label>

        {!hideNew ? (
          <div className="flex flex-wrap gap-2">
            {showOverviewButton && onOverview ? (
              <Button variant="secondary" size="sm" onClick={onOverview}>
                Overview
              </Button>
            ) : null}
            {onNewMeeting ? (
              <Button variant="primary" size="sm" onClick={onNewMeeting}>
                + New record
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}