import type { Meta, StoryObj } from "@storybook/react";
import { PageHeader } from "./PageHeader";
import { Breadcrumb } from "./Breadcrumb";
import { Button } from "../components/Button";

const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
  parameters: { layout: "padded" },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Payroll run",
    description: "February 2026 cycle",
    actions: <Button size="sm">Export</Button>,
  },
};

export const WithBreadcrumb: Story = {
  render: () => (
    <div className="w-full max-w-3xl">
      <PageHeader
        breadcrumb={
          <Breadcrumb
            items={[
              { id: "h", label: "Home", href: "#" },
              { id: "p", label: "Payroll", href: "#" },
              { id: "r", label: "February run" },
            ]}
          />
        }
        title="February payroll run"
        description="Review deductions, approve exceptions, then export."
        actions={
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              Preview
            </Button>
            <Button size="sm">Approve</Button>
          </div>
        }
      />
    </div>
  ),
};

export const TitleOnly: Story = {
  args: {
    title: "Settings",
  },
};
