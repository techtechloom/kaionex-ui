import { ReportPanelLayout } from "./ReportPanelLayout";
import { ReportDataTable, type ReportColumn } from "./ReportDataTable";
import { ReportScopeBar } from "./ReportScopeBar";
import { ReportChartControls, type ReportChartControlsProps } from "./ReportChartControls";
import type { ReportScopeBarProps } from "./types";

export interface ProductivityRow {
  id: string;
  date: string;
  name: string;
  score: number;
  tasksCompleted: number;
  activeMinutes: number;
}

export interface ProductivityReportPanelProps {
  scope: ReportScopeBarProps;
  rows: ProductivityRow[];
  kpis: { label: string; value: string | number }[];
  chartItems: { label: string; value: number }[];
  chartControls?: ReportChartControlsProps;
  loading?: boolean;
  error?: string;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
}

const columns: ReportColumn<ProductivityRow>[] = [
  { key: "date", label: "Date", sortValue: (r) => r.date },
  { key: "name", label: "Employee", searchValue: (r) => r.name },
  { key: "score", label: "Score %", sortValue: (r) => r.score },
  { key: "tasksCompleted", label: "Tasks", sortValue: (r) => r.tasksCompleted },
  {
    key: "activeMinutes",
    label: "Active min",
    sortValue: (r) => r.activeMinutes,
  },
];

export function ProductivityReportPanel({
  scope,
  rows,
  kpis,
  chartItems,
  chartControls,
  loading,
  error,
  onExportCsv,
  onExportPdf,
}: ProductivityReportPanelProps) {
  return (
  <div className="space-y-4">
    <ReportPanelLayout
      title="Productivity report"
      description="Scores, tasks, and active time for the selected window."
      scopeBar={
        <>
          <ReportScopeBar {...scope} />
          {chartControls ? (
            <ReportChartControls {...chartControls} />
          ) : null}
        </>
      }
      kpis={kpis}
      chartItems={chartItems}
      chartCaption="Daily score trend (sample)"
      chartValueFormatter={(v) => `${v}%`}
      loading={loading}
      error={error}
      empty={!loading && rows.length === 0}
      onExportCsv={onExportCsv}
      onExportPdf={onExportPdf}
      table={
        <ReportDataTable
          columns={columns}
          rows={rows}
          rowKey={(r) => r.id}
          searchPlaceholder="Search productivity…"
        />
      }
    />
  </div>
  );
}