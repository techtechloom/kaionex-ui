import { ReportPanelLayout } from "./ReportPanelLayout";
import { ReportDataTable, type ReportColumn } from "./ReportDataTable";
import { ReportScopeBar } from "./ReportScopeBar";
import type { ReportScopeBarProps } from "./types";
import { StatusChip } from "../../components/StatusChip";

export interface AttendanceDayRow {
  id: string;
  date: string;
  name: string;
  email: string;
  hoursText: string;
  accumulatedSec: number;
  checkInText: string;
  checkOutText: string;
  late: boolean;
  lateText?: string;
}

export interface AttendanceReportPanelProps {
  scope: ReportScopeBarProps;
  rows: AttendanceDayRow[];
  kpis: { label: string; value: string | number }[];
  chartItems: { label: string; value: number }[];
  loading?: boolean;
  error?: string;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
}

const columns: ReportColumn<AttendanceDayRow>[] = [
  { key: "date", label: "Date", sortValue: (r) => r.date },
  {
    key: "name",
    label: "Employee",
    searchValue: (r) => `${r.name} ${r.email}`,
    render: (r) => (
      <div>
        <div>{r.name}</div>
        <div className="text-xs text-kx-text-muted">{r.email}</div>
      </div>
    ),
  },
  {
    key: "hoursText",
    label: "Active hours",
    sortValue: (r) => r.accumulatedSec,
  },
  { key: "checkInText", label: "Check-in" },
  { key: "checkOutText", label: "Check-out" },
  {
    key: "late",
    label: "Late",
    sortValue: (r) => (r.late ? 1 : 0),
    render: (r) =>
      r.late ? (
        <StatusChip tone="warning" label={r.lateText || "Late"} />
      ) : (
        <StatusChip tone="success" label="On time" dot={false} />
      ),
  },
];

export function AttendanceReportPanel({
  scope,
  rows,
  kpis,
  chartItems,
  loading,
  error,
  onExportCsv,
  onExportPdf,
}: AttendanceReportPanelProps) {
  return (
    <ReportPanelLayout
      title="Attendance & hours"
      description="Active hours are Start-work clock time."
      scopeBar={<ReportScopeBar {...scope} />}
      kpis={kpis}
      chartItems={chartItems}
      chartCaption="Hours by person (top entries)"
      chartValueFormatter={(v) => `${v}h`}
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
          searchPlaceholder="Search attendance…"
        />
      }
    />
  );
}