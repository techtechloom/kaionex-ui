import type { Meta, StoryObj } from "@storybook/react";
import { AppShell } from "./AppShell";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { PageHeader } from "./PageHeader";
import { Breadcrumb } from "./Breadcrumb";
import { Footer } from "./Footer";
import { Button } from "../components/Button";
import { StatusChip } from "../components/StatusChip";
import { StatCard } from "../components/StatCard";

const meta = {
  title: "Layout/AppShell",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const navItems = [
  { id: "1", label: "Dashboard", active: true },
  { id: "2", label: "Employees" },
  { id: "3", label: "Attendance" },
  { id: "4", label: "Reports" },
  { id: "5", label: "Settings" },
];

export const Default: Story = {
  render: () => (
    <AppShell
      sidebar={
        <Sidebar
          productLabel="EMS"
          productSubtitle="Employee Management System"
          items={navItems}
        />
      }
      header={
        <Header
          actions={
            <Button size="sm" variant="secondary">
              Account
            </Button>
          }
        />
      }
      footer={<Footer meta="© Techloom.ai" />}
    >
      <PageHeader
        breadcrumb={
          <Breadcrumb
            items={[
              { id: "h", label: "Home", href: "#" },
              { id: "e", label: "Employees" },
            ]}
          />
        }
        title="Employees"
        description="Manage workforce records across KAIONEX EMS."
        actions={<Button size="sm">Add employee</Button>}
      />
      <div className="rounded-kx-xl border border-kx-border bg-kx-surface-raised p-6 text-sm text-kx-text-muted">
        Main content region
      </div>
    </AppShell>
  ),
};

export const Dashboard: Story = {
  render: () => (
    <AppShell
      sidebar={
        <Sidebar
          productLabel="EMS"
          productSubtitle="Employee Management System"
          items={navItems}
        />
      }
      header={
        <Header
          actions={
            <div className="flex items-center gap-2">
              <StatusChip tone="success" label="Online" />
              <Button size="sm" variant="outline">
                Notifications
              </Button>
              <Button size="sm" variant="secondary">
                Account
              </Button>
            </div>
          }
        />
      }
      footer={
        <Footer
          links={[
            { id: "d", label: "Docs", href: "#" },
            { id: "s", label: "Support", href: "#" },
          ]}
          meta="Leaf UI · v1.0.0"
        />
      }
    >
      <PageHeader
        breadcrumb={
          <Breadcrumb
            items={[
              { id: "h", label: "Home", href: "#" },
              { id: "d", label: "Dashboard" },
            ]}
          />
        }
        title="Operations dashboard"
        description="Live attendance, leave, and productivity for today."
        actions={
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              Export
            </Button>
            <Button size="sm">New report</Button>
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Clocked in" value="128" tone="success" />
        <StatCard label="On leave" value="9" tone="warning" />
        <StatCard label="Open tasks" value="42" tone="info" />
      </div>
      <div className="mt-4 rounded-kx-xl border border-kx-border bg-kx-surface-raised p-6 text-sm text-kx-text-muted">
        Charts and activity feed go here.
      </div>
    </AppShell>
  ),
};

export const CollapsedSidebar: Story = {
  render: () => (
    <AppShell
      sidebar={
        <Sidebar
          collapsed
          productLabel="EMS"
          items={navItems.map((item) => ({
            ...item,
            icon: <span aria-hidden>●</span>,
          }))}
        />
      }
      header={<Header actions={<Button size="sm">Account</Button>} />}
    >
      <PageHeader
        title="Compact shell"
        description="Collapsed sidebar for dense product screens."
      />
      <div className="rounded-kx-xl border border-kx-border bg-kx-surface-raised p-6 text-sm text-kx-text-muted">
        Content stretches wider when the rail is collapsed.
      </div>
    </AppShell>
  ),
};

export const NoFooter: Story = {
  render: () => (
    <AppShell
      sidebar={<Sidebar productLabel="POS" productSubtitle="Point of Sale" items={navItems} />}
      header={<Header actions={<Button size="sm">Shift</Button>} />}
    >
      <PageHeader title="Checkout" description="Footer is optional on transactional screens." />
      <div className="rounded-kx-xl border border-kx-border bg-kx-surface-raised p-6 text-sm text-kx-text-muted">
        POS content region
      </div>
    </AppShell>
  ),
};
