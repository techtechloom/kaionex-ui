import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";
import { ToolbarSelect, type ToolbarSelectOption } from "./ToolbarSelect";

export interface FileLibraryToolbarProps {
  fileType?: string;
  fileTypeOptions?: ToolbarSelectOption[];
  onFileTypeChange?: (value: string) => void;
  dateRange?: string;
  dateRangeOptions?: ToolbarSelectOption[];
  onDateRangeChange?: (value: string) => void;
  view?: "grid" | "list";
  onViewChange?: (view: "grid" | "list") => void;
  actions?: ReactNode;
  className?: string;
}

export function FileLibraryToolbar({
  fileType = "all",
  fileTypeOptions = [],
  onFileTypeChange,
  dateRange = "all",
  dateRangeOptions = [],
  onDateRangeChange,
  view = "grid",
  onViewChange,
  actions,
  className,
}: FileLibraryToolbarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 rounded-kx-lg border border-kx-border bg-kx-surface px-3 py-2",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        {fileTypeOptions.length ? (
          <ToolbarSelect
            label="Type"
            value={fileType}
            options={fileTypeOptions}
            onChange={onFileTypeChange}
            ariaLabel="Filter by file type"
          />
        ) : null}
        {dateRangeOptions.length ? (
          <ToolbarSelect
            label="Date"
            value={dateRange}
            options={dateRangeOptions}
            onChange={onDateRangeChange}
            ariaLabel="Filter by date"
          />
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {onViewChange ? (
          <div className="inline-flex rounded-kx-md border border-kx-border p-0.5" role="group" aria-label="View mode">
            <Button
              type="button"
              size="sm"
              variant={view === "grid" ? "soft" : "ghost"}
              onClick={() => onViewChange("grid")}
            >
              Grid
            </Button>
            <Button
              type="button"
              size="sm"
              variant={view === "list" ? "soft" : "ghost"}
              onClick={() => onViewChange("list")}
            >
              List
            </Button>
          </div>
        ) : null}
        {actions}
      </div>
    </div>
  );
}

export const FILE_TYPE_OPTIONS: ToolbarSelectOption[] = [
  { value: "all", label: "All types" },
  { value: "pdf", label: "PDF" },
  { value: "doc", label: "Word / Docs" },
  { value: "sheet", label: "Excel / Sheets" },
  { value: "ppt", label: "Slides" },
  { value: "image", label: "Images" },
  { value: "file", label: "Other files" },
];

export const DATE_RANGE_OPTIONS: ToolbarSelectOption[] = [
  { value: "all", label: "All dates" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "year", label: "This year" },
];