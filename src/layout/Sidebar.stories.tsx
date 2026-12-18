import type { Meta, StoryObj } from "@storybook/react";
import { Sidebar } from "./Sidebar";

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { id: "a", label: "Overview", active: true },
  { id: "b", label: "Attendance" },
  { id: "c", label: "Leave" },
  { id: "d", label: "Reports" },
  { id: "e", label: "Settings" },
];

export const Default: Story = {
  render: () => (
    <div className="h-screen w-64">
      <Sidebar
        items={items}
        productLabel="EMS"
        productSubtitle="Employee Management System"
      />
    </div>
  ),
};

export const Collapsed: Story = {
  render: () => (
    <div className="h-screen w-[4.5rem]">
      <Sidebar
        collapsed
        productLabel="EMS"
        items={items.map((item) => ({
          ...item,
          icon: <span aria-hidden>●</span>,
        }))}
      />
    </div>
  ),
};

export const LongNav: Story = {
  render: () => (
    <div className="h-screen w-64">
      <Sidebar
        productLabel="EMS"
        productSubtitle="Employee Management System"
        items={[
          ...items,
          { id: "f", label: "Documents" },
          { id: "g", label: "Credentials" },
          { id: "h", label: "Meetings" },
          { id: "i", label: "Gamification" },
          { id: "j", label: "Activity" },
          { id: "k", label: "Admin" },
        ]}
      />
    </div>
  ),
};
