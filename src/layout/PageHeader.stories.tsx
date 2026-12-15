import type { Meta, StoryObj } from "@storybook/react";
import { PageHeader } from "./PageHeader";
import { Button } from "../components/Button";

const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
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
