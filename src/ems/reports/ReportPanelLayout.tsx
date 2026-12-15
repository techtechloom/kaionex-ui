import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { StatCard } from "../../components/StatCard";
import { AlertBanner } from "../../components/AlertBanner";
import { Spinner } from "../../components/Spinner";
import { EmptyState } from "../../components/EmptyState";
import { SimpleBarChart, type BarChartItem } from "../shared";
import type { ReportKpi } from "./types";

export interface ReportPanelLayoutProps {
  title: string;
  description?: string;
  scopeBar: ReactNode;
  kpis?: ReportKpi[];
  chartItems?: BarChartItem[];
  chartCaption?: string;
  chartValueFormatter?: (value: number) => string;
  table?: ReactNode;
  loading?: boolean;
  error?: string;
  empty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
  toolbar?: ReactNode;
}

export function ReportPanelLayout({
  title,
  description,
  scopeBar,
  kpis = [],
  chartItems = [],
  chartCaption,
  chartValueFormatter,
  table,
  loading,
  error,
  empty,
  emptyTitle = "No data for this period",
  emptyDescription,
  onExportCsv,
  onExportPdf,
  toolbar,
}: ReportPanelLayoutProps) {
  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-kx-text">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm text-kx-text-muted">{description}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          {onExportCsv ? (
            <Button variant="secondary" size="sm" onClick={onExportCsv}>
              Export CSV
            </Button>
          ) : null}
          {onExportPdf ? (
            <Button variant="secondary" size="sm" onClick={onExportPdf}>
              Export PDF
            </Button>
          ) : null}
          {toolbar}
        </div>
      </header>

      {scopeBar}
      {error ? <AlertBanner tone="error" title={error} /> : null}

      {loading ? (
        <Spinner label="Loading report" className="min-h-[16rem]" />
      ) : empty ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <>
          {kpis.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((kpi) => (
                <StatCard
                  key={String(kpi.label)}
                  label={kpi.label}
                  value={kpi.value}
                  tone="brand"
                />
              ))}
            </div>
          ) : null}

          {chartItems.length > 0 ? (
            <SimpleBarChart
              className="rounded-kx-xl border border-kx-border bg-kx-surface-raised p-4"
              items={chartItems}
              caption={chartCaption}
              valueFormatter={chartValueFormatter}
            />
          ) : null}

          {table}
        </>
      )}
    </div>
  );
}