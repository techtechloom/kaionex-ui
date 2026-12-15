import type { Meta, StoryObj } from "@storybook/react";
import { AppShell } from "./AppShell";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { PageHeader } from "./PageHeader";
import { Breadcrumb } from "./Breadcrumb";
import { Footer } from "./Footer";
import { Button } from "../components/Button";

const meta = {
  title: "Layout/AppShell",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <AppShell
      sidebar={
        <Sidebar
          productLabel="EMS"
          items={[
            { id: "1", label: "Dashboard", active: true },
            { id: "2", label: "Employees" },
            { id: "3", label: "Reports" },
          ]}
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
