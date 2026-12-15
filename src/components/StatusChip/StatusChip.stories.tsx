import type { Meta, StoryObj } from "@storybook/react";
import { StatusChip } from "./StatusChip";

const meta = {
  title: "Components/StatusChip",
  component: StatusChip,
  tags: ["autodocs"],
} satisfies Meta<typeof StatusChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <StatusChip tone="success" label="Success" />
      <StatusChip tone="warning" label="Warning" />
      <StatusChip tone="error" label="Error" />
      <StatusChip tone="info" label="Info" />
      <StatusChip tone="progress" label="In progress" />
      <StatusChip tone="inactive" label="Inactive" />
    </div>
  ),
};
