import type { Meta, StoryObj } from "@storybook/react";
import { StatCard } from "./StatCard";

const meta = {
  title: "Components/StatCard",
  component: StatCard,
  tags: ["autodocs"],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {
  render: () => (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      <StatCard label="Active today" value="128" tone="brand" icon={<span>◎</span>} />
      <StatCard label="On break" value="14" tone="warning" icon={<span>◷</span>} />
      <StatCard label="Alerts" value="3" tone="error" icon={<span>!</span>} />
    </div>
  ),
};
