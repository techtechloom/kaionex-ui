import { ReportPanelLayout } from "./ReportPanelLayout";
import { ReportDataTable, type ReportColumn } from "./ReportDataTable";
import { ReportScopeBar } from "./ReportScopeBar";
import type { ReportScopeBarProps } from "./types";
import { StatusChip } from "../../components/StatusChip";

export interface SecurityAlertRow {
  id: string;
  type: string;
  user: string;
  status: string;
  at: string;
  detail: string;
}

export interface SecurityViolationRow {
  id: string;
  rule: string;
  user: string;
  at: string;
  action: string;
}

export interface SecuritySummaryReportPanelProps {
  scope: Omit<ReportScopeBarProps, "showEmployee">;
  alerts: SecurityAlertRow[];
  violations: SecurityViolationRow[];
  kpis: { label: string; value: string | number }[];
  chartItems: { label: string; value: number }[];
  loading?: boolean;
  error?: string;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
}

const alertColumns: ReportColumn<SecurityAlertRow>[] = [
  { key: "type", label: "Type" },
  { key: "user", label: "User", searchValue: (r) => `${r.user} ${r.detail}` },
  {
    key: "status",
    label: "Status",
    render: (r) => (
      <StatusChip
        tone={r.status === "Resolved" ? "success" : "warning"}
        label={r.status}
        dot={false}
      />
    ),
  },
  { key: "at", label: "When" },
  { key: "detail", label: "Detail" },
];

const violationColumns: ReportColumn<SecurityViolationRow>[] = [
  { key: "rule", label: "Rule" },
  { key: "user", label: "User" },
  { key: "action", label: "Action" },
  { key: "at", label: "When" },
];

export function SecuritySummaryReportPanel({
  scope,
  alerts,
  violations,
  kpis,
  chartItems,
  loading,
  error,
  onExportCsv,
  onExportPdf,
}: SecuritySummaryReportPanelProps) {
  return (
    <ReportPanelLayout
      title="Security summary"
      description="Alerts, policy violations, and audit activity."
      scopeBar={<ReportScopeBar {...scope} showEmployee={false} />}
      kpis={kpis}
      chartItems={chartItems}
      chartCaption="Event counts in period"
      loading={loading}
      error={error}
      empty={!loading && alerts.length === 0 && violations.length === 0}
      onExportCsv={onExportCsv}
      onExportPdf={onExportPdf}
      table={
        <div className="space-y-4">
          <ReportDataTable
            columns={alertColumns}
            rows={alerts}
            rowKey={(r) => r.id}
            searchPlaceholder="Search alerts…"
          />
          <ReportDataTable
            columns={violationColumns}
            rows={violations}
            rowKey={(r) => r.id}
            searchPlaceholder="Search violations…"
            emptyMessage="No violations in period."
          />
        </div>
      }
    />
  );
}