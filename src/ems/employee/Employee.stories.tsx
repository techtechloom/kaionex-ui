import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { EmployeeWorkspaceHeader } from "./EmployeeWorkspaceHeader";
import { EmployeeLibraryTabs } from "./EmployeeLibraryTabs";
import { PeriodDatePicker } from "./PeriodDatePicker";
import { PermissionScopePicker } from "./PermissionScopePicker";
import { SriLankaWorkCalendar } from "./SriLankaWorkCalendar";
import { AttendanceHeatmap } from "./AttendanceHeatmap";
import { IndustryUpdatesWidget } from "./IndustryUpdatesWidget";
import { TodayWorkNotesView } from "./TodayWorkNotesView";
import { BeaconAvatarBadge } from "./BeaconAvatarBadge";
import { BreakResumePrompt } from "./BreakResumePrompt";
import { EmployeeOnboardingGate } from "./EmployeeOnboardingGate";
import { TurnstileGuard } from "../auth/TurnstileGuard";
import { SuccessToast } from "../SuccessToast";

const meta = {
  title: "EMS/Employee",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const WorkspaceHeader: Story = {
  render: () => (
    <EmployeeWorkspaceHeader
      stats={{ total: 42, active: 38, suspended: 2, offboarded: 2 }}
      usersActive
      onUsers={() => undefined}
      onRoles={() => undefined}
      onAdd={() => undefined}
    />
  ),
};

export const LibraryTabs: Story = {
  render: () => {
    const [tab, setTab] = useState("records");
    return (
      <EmployeeLibraryTabs
        tabs={[
          { id: "records", label: "Records" },
          { id: "wiki", label: "Company Wiki" },
          { id: "branding", label: "Branding" },
        ]}
        activeTabId={tab}
        onTabChange={setTab}
      >
        <p className="text-sm text-kx-text-muted">Panel for {tab}</p>
      </EmployeeLibraryTabs>
    );
  },
};

export const CalendarAndHeatmap: Story = {
  render: () => (
    <div className="grid max-w-4xl gap-4 lg:grid-cols-2">
      <SriLankaWorkCalendar
        year={2026}
        monthIndex={11}
        markers={[{ ymd: "2026-12-15", holiday: true }]}
        selectedYmd="2026-12-15"
      />
      <AttendanceHeatmap
        userName="Asha Perera"
        weeks={Array.from({ length: 12 }, (_, wi) =>
          Array.from({ length: 7 }, (_, di) => ({
            ymd: `${wi}-${di}`,
            level: ((wi + di) % 5) as 0 | 1 | 2 | 3 | 4,
          })),
        )}
      />
    </div>
  ),
};

export const Widgets: Story = {
  render: () => (
    <div className="max-w-3xl space-y-4">
      <IndustryUpdatesWidget
        categories={[
          { id: "ai", label: "AI" },
          { id: "web", label: "Web" },
        ]}
        items={[
          {
            id: "1",
            title: "Sample industry headline",
            source: "Kaionex digest",
            dateLabel: "Today",
            categoryId: "ai",
          },
        ]}
        observanceLabels={["World Design Day"]}
      />
      <TodayWorkNotesView
        notes={[
          {
            id: "n1",
            authorName: "Nimal",
            body: "Finishing Q4 report wireframes.",
            timeLabel: "9:12 AM",
          },
        ]}
      />
      <PermissionScopePicker value="team" onChange={() => undefined} />
      <PeriodDatePicker period="today" onChange={() => undefined} />
    </div>
  ),
};

export const BeaconsAndBreaks: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <BeaconAvatarBadge name="Asha" status="attention" statusLabel="Beacon" />
      <BreakResumePrompt
        open
        onStayOnBreak={() => undefined}
        onContinueWork={() => undefined}
      />
    </div>
  ),
};

export const OnboardingAndAuth: Story = {
  render: () => (
    <div className="max-w-md space-y-4">
      <EmployeeOnboardingGate
        steps={[
          { id: "profile", label: "Complete profile", done: true },
          { id: "2fa", label: "Enable 2FA" },
        ]}
        currentStepId="2fa"
      />
      <TurnstileGuard />
      <SuccessToast message="Settings saved." />
    </div>
  ),
};