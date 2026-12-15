import type { Meta, StoryObj } from "@storybook/react";
import { Sidebar } from "./Sidebar";

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="h-screen w-64">
      <Sidebar
        items={[
          { id: "a", label: "Overview", active: true },
          { id: "b", label: "Attendance" },
          { id: "c", label: "Leave" },
          { id: "d", label: "Reports" },
        ]}
        productLabel="EMS"
        productSubtitle="Employee Management System"
      />
    </div>
  ),
};
