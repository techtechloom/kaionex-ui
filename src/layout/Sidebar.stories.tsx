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
    <div className="h-screen w-64 bg-[var(--color-charcoal)]">
      <Sidebar
        items={[
          { id: "a", label: "Overview", active: true },
          { id: "b", label: "Inventory" },
        ]}
        productLabel="POS"
      />
    </div>
  ),
};
