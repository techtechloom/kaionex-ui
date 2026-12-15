import { ReportPanelLayout } from "./ReportPanelLayout";
import { ReportDataTable, type ReportColumn } from "./ReportDataTable";
import { ReportScopeBar } from "./ReportScopeBar";
import type { ReportScopeBarProps } from "./types";
import { StatusChip } from "../../components/StatusChip";

export interface WorkOutputTaskRow {
  id: string;
  title: string;
  assignee: string;
  status: string;
  dueDate: string;
  overdue: boolean;
}

export interface WorkOutputMeetingRow {
  id: string;
  title: string;
  date: string;
  kind: "meeting" | "record";
}

export interface WorkOutputReportPanelProps {
  scope: ReportScopeBarProps;
  tasks: WorkOutputTaskRow[];
  meetings: WorkOutputMeetingRow[];
  kpis: { label: string; value: string | number }[];
  chartItems: { label: string; value: number }[];
  loading?: boolean;
  error?: string;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
}

const taskColumns: ReportColumn<WorkOutputTaskRow>[] = [
  { key: "title", label: "Task", searchValue: (r) => `${r.title} ${r.assignee}` },
  { key: "assignee", label: "Assignee" },
  {
    key: "status",
    label: "Status",
    render: (r) => (
      <StatusChip
        tone={r.overdue ? "error" : "progress"}
        label={r.status}
        dot={false}
      />
    ),
  },
  { key: "dueDate", label: "Due" },
];

const meetingColumns: ReportColumn<WorkOutputMeetingRow>[] = [
  { key: "title", label: "Title" },
  { key: "date", label: "Date" },
  {
    key: "kind",
    label: "Type",
    render: (r) => (
      <StatusChip
        tone={r.kind === "meeting" ? "info" : "success"}
        label={r.kind === "meeting" ? "Meeting" : "Record"}
        dot={false}
      />
    ),
  },
];

export function WorkOutputReportPanel({
  scope,
  tasks,
  meetings,
  kpis,
  chartItems,
  loading,
  error,
  onExportCsv,
  onExportPdf,
}: WorkOutputReportPanelProps) {
  return (
    <ReportPanelLayout
      title="Work output"
      description="Tasks and meetings/records in range."
      scopeBar={<ReportScopeBar {...scope} />}
      kpis={kpis}
      chartItems={chartItems}
      chartCaption="Completed vs open tasks"
      loading={loading}
      error={error}
      empty={!loading && tasks.length === 0 && meetings.length === 0}
      onExportCsv={onExportCsv}
      onExportPdf={onExportPdf}
      table={
        <div className="space-y-4">
          <ReportDataTable
            columns={taskColumns}
            rows={tasks}
            rowKey={(r) => r.id}
            searchPlaceholder="Search tasks…"
          />
          <ReportDataTable
            columns={meetingColumns}
            rows={meetings}
            rowKey={(r) => r.id}
            searchPlaceholder="Search meetings…"
            emptyMessage="No meetings in range."
          />
        </div>
      }
    />
  );
}