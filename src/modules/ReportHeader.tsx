import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../components/Button";
import { cn } from "../utils/cn";

export interface ReportHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  onExportPdf?: () => void;
  onExportCsv?: () => void;
  onExportExcel?: () => void;
  actions?: ReactNode;
}

export function ReportHeader({
  title,
  subtitle,
  meta,
  onExportPdf,
  onExportCsv,
  onExportExcel,
  actions,
  className,
  ...rest
}: ReportHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-start justify-between gap-4 rounded-kx-xl border border-kx-border bg-kx-surface-raised p-5 shadow-kx-sm",
        className,
      )}
      {...rest}
    >
      <div className="min-w-0 space-y-1">
        <h2 className="text-lg font-semibold text-kx-text">{title}</h2>
        {subtitle ? (
          <p className="text-sm text-kx-text-muted">{subtitle}</p>
        ) : null}
        {meta ? (
          <p className="text-xs text-kx-text-subtle">{meta}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        {onExportCsv ? (
          <Button variant="outline" size="sm" onClick={onExportCsv}>
            Export CSV
          </Button>
        ) : null}
        {onExportExcel ? (
          <Button variant="outline" size="sm" onClick={onExportExcel}>
            Export Excel
          </Button>
        ) : null}
        {onExportPdf ? (
          <Button variant="primary" size="sm" onClick={onExportPdf}>
            Export PDF
          </Button>
        ) : null}
      </div>
    </div>
  );
}
