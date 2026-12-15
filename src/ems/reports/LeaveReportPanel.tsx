import { ReportPanelLayout } from "./ReportPanelLayout";
import { ReportDataTable, type ReportColumn } from "./ReportDataTable";
import { ReportScopeBar } from "./ReportScopeBar";
import type { ReportScopeBarProps } from "./types";
import { StatusChip } from "../../components/StatusChip";

export interface LeaveRow {
  id: string;
  name: string;
  email: string;
  type: string;
  status: string;
  startDate: string;
  endDate: string;
  dayUnits: number;
  reason: string;
}

export interface LeaveBalanceRow {
  userId: string;
  name: string;
  sick: number | null;
  casual: number | null;
  vacation: number | null;
}

export interface LeaveReportPanelProps {
  scope: ReportScopeBarProps;
  leaves: LeaveRow[];
  balances?: LeaveBalanceRow[];
  kpis: { label: string; value: string | number }[];
  chartItems: { label: string; value: number }[];
  loading?: boolean;
  error?: string;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
}

function statusTone(status: string) {
  const s = status.toUpperCase();
  if (s === "APPROVED") return "success" as const;
  if (s === "PENDING") return "warning" as const;
  if (s === "REJECTED") return "error" as const;
  return "info" as const;
}

const leaveColumns: ReportColumn<LeaveRow>[] = [
  { key: "name", label: "Employee", searchValue: (r) => `${r.name} ${r.email}` },
  { key: "type", label: "Type" },
  {
    key: "status",
    label: "Status",
    render: (r) => (
      <StatusChip tone={statusTone(r.status)} label={r.status} dot={false} />
    ),
  },
  { key: "startDate", label: "Start" },
  { key: "endDate", label: "End" },
  { key: "dayUnits", label: "Days", sortValue: (r) => r.dayUnits },
];

const balanceColumns: ReportColumn<LeaveBalanceRow>[] = [
  { key: "name", label: "Employee" },
  { key: "sick", label: "Sick" },
  { key: "casual", label: "Casual" },
  { key: "vacation", label: "Vacation" },
];

export function LeaveReportPanel({
  scope,
  leaves,
  balances = [],
  kpis,
  chartItems,
  loading,
  error,
  onExportCsv,
  onExportPdf,
}: LeaveReportPanelProps) {
  return (
    <ReportPanelLayout
      title="Leave report"
      description="Requests overlapping the selected period."
      scopeBar={<ReportScopeBar {...scope} />}
      kpis={kpis}
      chartItems={chartItems}
      chartCaption="Leave volume by type"
      loading={loading}
      error={error}
      empty={!loading && leaves.length === 0}
      onExportCsv={onExportCsv}
      onExportPdf={onExportPdf}
      table={
        <div className="space-y-4">
          <ReportDataTable
            columns={leaveColumns}
            rows={leaves}
            rowKey={(r) => r.id}
            searchPlaceholder="Search leave…"
          />
          {balances.length > 0 ? (
            <ReportDataTable
              columns={balanceColumns}
              rows={balances}
              rowKey={(r) => r.userId}
              searchPlaceholder="Search balances…"
              emptyMessage="No balance rows."
            />
          ) : null}
        </div>
      }
    />
  );
}