import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumb } from "./Breadcrumb";

const meta = {
  title: "Layout/Breadcrumb",
  component: Breadcrumb,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { id: "1", label: "FMS", href: "#" },
      { id: "2", label: "Ledgers", href: "#" },
      { id: "3", label: "General" },
    ],
  },
};

export const TwoLevels: Story = {
  args: {
    items: [
      { id: "1", label: "Home", href: "#" },
      { id: "2", label: "Employees" },
    ],
  },
};

export const Deep: Story = {
  args: {
    items: [
      { id: "1", label: "EMS", href: "#" },
      { id: "2", label: "Reports", href: "#" },
      { id: "3", label: "Attendance", href: "#" },
      { id: "4", label: "Daily", href: "#" },
      { id: "5", label: "18 Dec 2026" },
    ],
  },
};
