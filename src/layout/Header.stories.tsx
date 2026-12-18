import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";
import { Button } from "../components/Button";
import { StatusChip } from "../components/StatusChip";

const meta = {
  title: "Layout/Header",
  component: Header,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-4xl rounded-kx-lg border border-kx-border">
      <Header actions={<Button size="sm">Settings</Button>} />
    </div>
  ),
};

export const WithActions: Story = {
  render: () => (
    <div className="w-full max-w-4xl rounded-kx-lg border border-kx-border">
      <Header
        actions={
          <div className="flex items-center gap-2">
            <StatusChip tone="success" label="Live" />
            <Button size="sm" variant="outline">
              Search
            </Button>
            <Button size="sm" variant="secondary">
              Account
            </Button>
          </div>
        }
      />
    </div>
  ),
};

export const Minimal: Story = {
  render: () => (
    <div className="w-full max-w-4xl rounded-kx-lg border border-kx-border">
      <Header />
    </div>
  ),
};
