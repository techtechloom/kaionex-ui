import type { Meta, StoryObj } from "@storybook/react";
import { useState, type ReactNode } from "react";
import {
  AnnouncementPopup,
  BrandLogo,
  CompanyLogo,
  ErrorBoundary,
  KaionexProductLauncher,
  LoginProductShowcase,
  NotificationDrawer,
  RouteProgress,
  SystemUpdateBanner,
} from "./index";
import type { NotificationItem } from "./NotificationDrawer";

const meta = {
  title: "EMS/Chrome",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleNotifications: NotificationItem[] = [
  {
    id: "1",
    title: "Leave request pending",
    body: "Alex requested casual leave for Friday.",
    type: "leave",
    unread: true,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    actions: [
      { id: "approve", label: "Approve", variant: "approve" },
      { id: "reject", label: "Reject", variant: "reject" },
    ],
  },
  {
    id: "2",
    title: "Task assigned",
    body: "Review Q1 attendance export.",
    type: "task_assigned",
    unread: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const Branding: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-8 p-6">
      <BrandLogo href="/" />
      <BrandLogo compact subtitle="" />
      <CompanyLogo size="hero" />
    </div>
  ),
};

export const ProductLauncher: Story = {
  render: () => (
    <div className="max-w-xs p-6">
      <KaionexProductLauncher variant="panel" />
    </div>
  ),
};

export const LoginShowcase: Story = {
  render: () => (
    <div className="max-w-lg p-4">
      <LoginProductShowcase />
    </div>
  ),
};

export const SystemUpdate: Story = {
  render: () => (
    <SystemUpdateBanner
      update={{ message: "Deploy 2026.01.15 includes chat fixes." }}
      onRefresh={() => undefined}
    />
  ),
};

export const RouteProgressDemo: Story = {
  render: () => <RouteProgress routeKey="dashboard" />,
};

export const Notifications: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button
          type="button"
          className="m-4 rounded border px-3 py-2 text-sm"
          onClick={() => setOpen(true)}
        >
          Open drawer
        </button>
        <NotificationDrawer
          open={open}
          onClose={() => setOpen(false)}
          items={sampleNotifications}
        />
      </>
    );
  },
};

export const Announcement: Story = {
  render: () => (
    <AnnouncementPopup
      dialogOpen
      current={{
        id: "a1",
        title: "Office reopening policy",
        message:
          "Please review the updated hybrid schedule effective next Monday.",
        priority: "urgent",
        senderName: "HR",
        createdAt: new Date().toISOString(),
      }}
      queueRemaining={[
        { id: "a2", title: "Benefits enrollment window" },
      ]}
      onAccept={() => undefined}
      onClose={() => undefined}
    />
  ),
};

function BrokenChild(): ReactNode {
  throw new Error("Storybook demo error");
  return null;
}

export const ErrorBoundaryDemo: Story = {
  render: () => (
    <ErrorBoundary onClearSession={() => undefined}>
      <BrokenChild />
    </ErrorBoundary>
  ),
};