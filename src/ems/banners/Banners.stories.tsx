import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import {
  AdminLeaveBanner,
  EmployeeLeaveBanner,
  HoursBanner,
  ReportsBanner,
  RecordsBanner,
  ActivityBanner,
  ScreenshotsBanner,
  DocumentsBanner,
  MyDocumentsBanner,
  CredentialsBanner,
  MeetingsBanner,
  TeamBeaconBanner,
  BannerRangeToggle,
} from "./index";

const meta = {
  title: "EMS/Banners",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const AdminLeave: Story = {
  render: () => (
    <AdminLeaveBanner
      displayName="Sam"
      pendingCount={3}
      onLeaveToday={2}
      onGoToApprovals={() => undefined}
    />
  ),
};

export const EmployeeLeave: Story = {
  render: () => (
    <EmployeeLeaveBanner
      displayName="Alex"
      available={12}
      used={4}
      beforeMarch31={2}
    />
  ),
};

export const Hours: Story = {
  render: () => (
    <HoursBanner
      chips={[
        { label: "Logged", value: "38h" },
        { label: "Break", value: "4h" },
      ]}
      rangeOptions={[
        { id: "week", label: "This week", simpleLabel: "Week" },
        { id: "month", label: "This month", simpleLabel: "Month" },
      ]}
      rangeId="week"
      showExport
      onExport={() => undefined}
    />
  ),
};

export const Reports: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return (
      <ReportsBanner
        countLabel="6 report types"
        query={q}
        onQueryChange={setQ}
        onBack={() => undefined}
      />
    );
  },
};

export const Records: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return (
      <RecordsBanner
        query={q}
        onQueryChange={setQ}
        from="2026-01-01"
        to="2026-01-31"
        onNewRecord={() => undefined}
      />
    );
  },
};

export const Activity: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return (
      <ActivityBanner
        query={q}
        onQueryChange={setQ}
        countLabel="24 employees"
        periodControl={
          <BannerRangeToggle
            rangeId="today"
            rangeOptions={[
              { id: "today", label: "Today" },
              { id: "week", label: "Week" },
            ]}
          />
        }
        onRefresh={() => undefined}
      />
    );
  },
};

export const Screenshots: Story = {
  render: () => (
    <ScreenshotsBanner
      countLabel="128 shots"
      users={[
        { id: "1", name: "Jamie" },
        { id: "2", name: "Riley" },
      ]}
      dateFilter="2026-01-15"
      onClearDate={() => undefined}
      onRefresh={() => undefined}
    />
  ),
};

export const Documents: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return (
      <DocumentsBanner
        chips={[{ label: "Folders", value: 12 }]}
        query={q}
        onQueryChange={setQ}
        sortOptions={[
          { value: "newest", label: "Sort: newest" },
          { value: "name", label: "Sort: name" },
        ]}
        onUpload={() => undefined}
      />
    );
  },
};

export const MyDocuments: Story = {
  render: () => (
    <MyDocumentsBanner
      chips={[{ label: "Files", value: 8 }]}
      onRefresh={() => undefined}
    />
  ),
};

export const Credentials: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return (
      <CredentialsBanner
        countLabel="42 entries"
        query={q}
        onQueryChange={setQ}
        onAdd={() => undefined}
      />
    );
  },
};

export const Meetings: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return (
      <MeetingsBanner
        query={q}
        onQueryChange={setQ}
        onNewMeeting={() => undefined}
      />
    );
  },
};

export const TeamBeacon: Story = {
  render: () => (
    <TeamBeaconBanner
      beacons={[
        {
          id: "b1",
          personName: "Jordan",
          reason: "Need help at front desk",
          locationLabel: "Lobby",
        },
      ]}
      onAcknowledge={() => undefined}
      onAssist={() => undefined}
    />
  ),
};