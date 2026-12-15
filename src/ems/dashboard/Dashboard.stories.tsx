import type { Meta, StoryObj } from "@storybook/react";
import { DashboardClock } from "./DashboardClock";
import { DashboardTeamInsights } from "./DashboardTeamInsights";
import { AppDashboard } from "./AppDashboard";
import { MonitorControls } from "./MonitorControls";
import { MarketingCalendarPanel } from "./MarketingCalendarPanel";
import { PresenceStrip } from "../../modules/PresenceStrip";

const meta = {
  title: "EMS/Dashboard",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Clock: Story = {
  render: () => <DashboardClock now="2026-12-15T11:30:00" />,
};

export const TeamInsights: Story = {
  render: () => (
    <DashboardTeamInsights
      weekLabel="Dec 8 – 14"
      totalHoursLabel="186h 20m"
      members={[
        { id: "1", name: "Asha Perera", hoursLabel: "38h" },
        { id: "2", name: "Nimal Fernando", hoursLabel: "40h" },
      ]}
    />
  ),
};

export const AppShell: Story = {
  render: () => (
    <AppDashboard
      employees={[
        { id: "1", name: "Asha Perera" },
        { id: "2", name: "Nimal Fernando" },
      ]}
      heatmapPoints={Array.from({ length: 24 }, (_, hour) => ({
        hour,
        count: hour >= 9 && hour <= 17 ? Math.floor(Math.random() * 8) : 0,
      }))}
      snapshots={[
        {
          id: "1",
          email: "asha@kaionex.app",
          status: "active",
          windowTitle: "Figma — EMS designs",
        },
      ]}
      presenceSlot={
        <PresenceStrip
          users={[
            { id: "1", name: "Asha", online: true },
            { id: "2", name: "Nimal", online: true },
          ]}
        />
      }
    />
  ),
};

export const ControlsAndMarketing: Story = {
  render: () => (
    <div className="grid max-w-4xl gap-4 lg:grid-cols-2">
      <MonitorControls state="active" />
      <MarketingCalendarPanel
        monthLabel="December 2026"
        days={[
          {
            id: "d1",
            label: "Product launch email",
            dateLabel: "Dec 18",
            hint: "Campaign",
          },
        ]}
      />
    </div>
  ),
};