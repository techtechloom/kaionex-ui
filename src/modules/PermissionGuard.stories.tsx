import type { Meta, StoryObj } from "@storybook/react";
import { PermissionGuard } from "./PermissionGuard";

const meta = {
  title: "Shared Modules/PermissionGuard",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Allowed: Story = {
  render: () => (
    <PermissionGuard allowed>
      <p className="p-8 text-sm text-kx-success">Allowed content visible</p>
    </PermissionGuard>
  ),
};

export const Denied: Story = {
  render: () => <PermissionGuard allowed={false} />,
};
