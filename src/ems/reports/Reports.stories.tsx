import type { Meta, StoryObj } from "@storybook/react";
import { ReportsBanner } from "./ReportsBanner";
import { ReportScopeBar } from "./ReportScopeBar";
import { AttendanceReportPanel } from "./AttendanceReportPanel";
import { LeaveReportPanel } from "./LeaveReportPanel";
import { ProductivityReportPanel } from "./ProductivityReportPanel";
import { WorkOutputReportPanel } from "./WorkOutputReportPanel";
import { SecuritySummaryReportPanel } from "./SecuritySummaryReportPanel";
import {
  sampleAttendanceRows,
  sampleLeaveRows,
  sampleProductivityRows,
  sampleReportScope,
  sampleReportUsers,
} from "./sampleData";

const meta = {
  title: "EMS/Reports",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Banner: Story = {
  render: () => (
    <ReportsBanner
      countLabel="6 report types"
      query=""
      onQueryChange={() => undefined}
      onBack={() => undefined}
    />
  ),
};

export const ScopeBar: Story = {
  render: () => <ReportScopeBar {...sampleReportScope} onApply={() => undefined} />,
};

export const Attendance: Story = {
  render: () => (
    <AttendanceReportPanel
      scope={sampleReportScope}
      rows={sampleAttendanceRows}
      kpis={[
        { label: "People with hours", value: 2 },
        { label: "Active hours", value: "13h 55m" },
        { label: "Person-days", value: 2 },
        { label: "Late (≥1 day)", value: 1 },
      ]}
      chartItems={[
        { label: "Anya", value: 7.8 },
        { label: "Dev", value: 6.2 },
      ]}
    />
  ),
};

export const Leave: Story = {
  render: () => (
    <LeaveReportPanel
      scope={{ ...sampleReportScope, preset: "month" }}
      leaves={sampleLeaveRows}
      kpis={[
        { label: "In period", value: 1 },
        { label: "Pending", value: 0 },
        { label: "Approved", value: 1 },
      ]}
      chartItems={[{ label: "Casual", value: 1 }]}
    />
  ),
};

export const Productivity: Story = {
  render: () => (
    <ProductivityReportPanel
      scope={sampleReportScope}
      rows={sampleProductivityRows}
      kpis={[
        { label: "Avg score", value: "82%" },
        { label: "Tasks done", value: 9 },
      ]}
      chartItems={[
        { label: "Mar 8", value: 79 },
        { label: "Mar 9", value: 86 },
      ]}
      chartControls={{
        isAdmin: true,
        users: sampleReportUsers,
        reportDepartment: "",
        onReportDepartmentChange: () => undefined,
        reportRollup: "day",
        onReportRollupChange: () => undefined,
        compareIds: ["u1", "u2"],
        onCompareIdsChange: () => undefined,
        compareData: {
          employees: [{ userId: "u1", name: "Anya" }],
          rows: [
            { dateLabel: "Mon", score_u1: 80 },
            { dateLabel: "Tue", score_u1: 86 },
          ],
        },
        onRunCompare: () => undefined,
        onExportChartsPdf: () => undefined,
      }}
    />
  ),
};

export const WorkOutput: Story = {
  render: () => (
    <WorkOutputReportPanel
      scope={sampleReportScope}
      tasks={[
        {
          id: "t1",
          title: "Ship Leaf UI EMS port",
          assignee: "Anya Silva",
          status: "In progress",
          dueDate: "2026-03-12",
          overdue: false,
        },
      ]}
      meetings={[
        { id: "m1", title: "Sprint review", date: "2026-03-09", kind: "meeting" },
      ]}
      kpis={[
        { label: "Open tasks", value: 3 },
        { label: "Done tasks", value: 12 },
        { label: "Meetings", value: 2 },
      ]}
      chartItems={[
        { label: "Done", value: 12 },
        { label: "Open", value: 3 },
      ]}
    />
  ),
};

export const SecuritySummary: Story = {
  render: () => (
    <SecuritySummaryReportPanel
      scope={{ ...sampleReportScope, preset: "month" }}
      alerts={[
        {
          id: "s1",
          type: "impossible_travel",
          user: "dev@example.com",
          status: "Open",
          at: "2026-03-09 10:14",
          detail: "Login from new region",
        },
      ]}
      violations={[
        {
          id: "v1",
          rule: "clipboard_exfil",
          user: "guest@example.com",
          at: "2026-03-08 15:02",
          action: "Blocked",
        },
      ]}
      kpis={[
        { label: "Alerts", value: 1 },
        { label: "Open", value: 1 },
        { label: "Violations", value: 1 },
        { label: "Audit events", value: 42 },
      ]}
      chartItems={[
        { label: "Alerts", value: 1 },
        { label: "Unresolved", value: 1 },
        { label: "Blocked hits", value: 1 },
        { label: "Audit", value: 42 },
      ]}
    />
  ),
};