import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";
import { Button } from "../components/Button";

const meta = {
  title: "Layout/Header",
  component: Header,
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-3xl rounded-kx-lg border border-kx-border">
      <Header actions={<Button size="sm">Settings</Button>} />
    </div>
  ),
};
