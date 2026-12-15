import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { EmptyState } from "../../components/EmptyState";
import { SelectInput, TextInput } from "../../components/FormInputs";
import { Spinner } from "../../components/Spinner";
import { StatusChip } from "../../components/StatusChip";
import type { MeetingsOverviewPanelProps, RecordOverviewItem } from "./types";

const DATE_RANGE_OPTIONS = [
  { value: "all", label: "All dates" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
];

const FILE_TYPE_OPTIONS = [
  { value: "all", label: "All types" },
  { value: "pdf", label: "PDF / file" },
  { value: "note", label: "Notes only" },
  { value: "link", label: "Drive links" },
];

function kindTone(kind: RecordOverviewItem["kind"]) {
  if (kind === "link") return "info" as const;
  if (kind === "note") return "progress" as const;
  return "success" as const;
}

function kindLabel(kind: RecordOverviewItem["kind"]) {
  if (kind === "link") return "Link";
  if (kind === "note") return "Note";
  return "File";
}

/** Presentational records library overview (folders + file grid/list). */
export function MeetingsOverviewPanel({
  title = "Records",
  subtitle = "Save Drive links for meetings, workshops, and 1:1s.",
  records,
  folders,
  loading = false,
  query,
  onQueryChange,
  folder,
  onFolderChange,
  fileType = "all",
  onFileTypeChange,
  dateRange = "all",
  onDateRangeChange,
  view = "grid",
  onViewChange,
  onNewRecord,
  onCreateFolder,
  onAddLink,
  onSelectRecord,
  onEditRecord,
  onDownloadRecord,
  onDeleteRecord,
  emptyState,
  className,
  ...rest
}: MeetingsOverviewPanelProps & HTMLAttributes<HTMLDivElement>) {
  const folderKey = folder || "all";
  const showEmpty = !loading && records.length === 0 && folders.length === 0;

  return (
    <div className={cn("space-y-4", className)} {...rest}>
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-kx-text">{title}</h1>
        <p className="text-sm text-kx-text-muted">{subtitle}</p>
      </header>

      <div className="flex flex-wrap items-end gap-2 rounded-kx-xl border border-kx-border bg-kx-surface-raised p-3">
        <TextInput
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search…"
          aria-label="Search records"
          className="min-w-[10rem] flex-1"
        />

        <SelectInput
          aria-label="Filter by folder"
          value={folderKey}
          onChange={(e) =>
            onFolderChange(e.target.value === "all" ? "" : e.target.value)
          }
          className="w-auto min-w-[9rem]"
          options={[
            { value: "all", label: "All folders" },
            ...folders.map((f) => ({
              value: f.key,
              label: `${f.label} (${f.count})`,
            })),
          ]}
        />

        {onFileTypeChange ? (
          <SelectInput
            aria-label="Filter by file type"
            value={fileType}
            onChange={(e) => onFileTypeChange(e.target.value)}
            className="w-auto min-w-[8rem]"
            options={FILE_TYPE_OPTIONS}
          />
        ) : null}

        {onDateRangeChange ? (
          <SelectInput
            aria-label="Filter by date"
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value)}
            className="w-auto min-w-[8rem]"
            options={DATE_RANGE_OPTIONS}
          />
        ) : null}

        <div className="ml-auto flex flex-wrap gap-2">
          {onViewChange ? (
            <>
              <Button
                variant={view === "grid" ? "soft" : "secondary"}
                size="sm"
                onClick={() => onViewChange("grid")}
              >
                Grid
              </Button>
              <Button
                variant={view === "list" ? "soft" : "secondary"}
                size="sm"
                onClick={() => onViewChange("list")}
              >
                List
              </Button>
            </>
          ) : null}
          {onCreateFolder ? (
            <Button variant="secondary" size="sm" onClick={onCreateFolder}>
              Create folder
            </Button>
          ) : null}
          {onAddLink ? (
            <Button variant="secondary" size="sm" onClick={onAddLink}>
              Add Drive link
            </Button>
          ) : null}
          {onNewRecord ? (
            <Button variant="primary" size="sm" onClick={onNewRecord}>
              New record
            </Button>
          ) : null}
        </div>
      </div>

      {loading ? (
        <Spinner label="Loading records" className="min-h-[12rem]" />
      ) : showEmpty ? (
        emptyState ?? (
          <EmptyState
            title="No records yet"
            description="Create a record or add a Drive link to get started."
            action={
              onNewRecord ? (
                <Button variant="primary" onClick={onNewRecord}>
                  New record
                </Button>
              ) : undefined
            }
          />
        )
      ) : (
        <div className="space-y-4">
          {folders.length > 0 && folderKey === "all" && !query.trim() ? (
            <div aria-labelledby="ems-records-folders">
              <p
                id="ems-records-folders"
                className="mb-2 text-xs font-semibold uppercase tracking-wide text-kx-text-muted"
              >
                Folders
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {folders.map((f) => (
                  <Card
                    key={f.key}
                    className="cursor-pointer transition hover:border-[var(--color-brand-primary)]"
                    title={f.label}
                    description={`${f.count} item${f.count === 1 ? "" : "s"}`}
                    onClick={() => onFolderChange(f.key)}
                  >
                    <span className="text-2xl" aria-hidden>
                      📁
                    </span>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}

          {records.length > 0 ? (
            view === "list" ? (
              <Card className="overflow-hidden p-0">
                <ul className="divide-y divide-kx-border">
                  {records.map((row) => (
                    <li
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-kx-surface"
                    >
                      <button
                        type="button"
                        className="min-w-0 flex-1 text-left"
                        onClick={() => onSelectRecord?.(row.id)}
                      >
                        <p className="truncate font-medium text-kx-text">
                          {row.title}
                        </p>
                        <p className="truncate text-xs text-kx-text-muted">
                          {row.meta}
                        </p>
                      </button>
                      <StatusChip
                        tone={kindTone(row.kind)}
                        label={kindLabel(row.kind)}
                      />
                      <div className="flex gap-1">
                        {onEditRecord ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEditRecord(row.id)}
                          >
                            Edit
                          </Button>
                        ) : null}
                        {onDownloadRecord ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDownloadRecord(row.id)}
                          >
                            Download
                          </Button>
                        ) : null}
                        {onDeleteRecord ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDeleteRecord(row.id)}
                          >
                            Delete
                          </Button>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {records.map((row) => (
                  <Card
                    key={row.id}
                    title={row.title}
                    description={row.meta}
                    actions={
                      <StatusChip
                        tone={kindTone(row.kind)}
                        label={kindLabel(row.kind)}
                        dot={false}
                      />
                    }
                    className="flex flex-col"
                  >
                    <div className="mt-2 flex flex-wrap gap-1">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onSelectRecord?.(row.id)}
                      >
                        Open
                      </Button>
                      {onEditRecord ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEditRecord(row.id)}
                        >
                          Edit
                        </Button>
                      ) : null}
                    </div>
                  </Card>
                ))}
              </div>
            )
          ) : null}
        </div>
      )}
    </div>
  );
}