import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Workspace usage",
    description: "Shared across EMS, FMS, and POS",
    actions: (
      <Button size="sm" variant="ghost">
        Details
      </Button>
    ),
    children: <p className="text-sm text-kx-text-muted">142 active seats</p>,
    footer: <p className="text-xs text-kx-text-subtle">Updated 2h ago</p>,
  },
};
