import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ConfirmDialog } from "./ConfirmDialog";
import { Button } from "../Button";

const meta = {
  title: "Components/ConfirmDialog",
  component: ConfirmDialog,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo({
  danger,
  requirePassword,
  requireReason,
}: {
  danger?: boolean;
  requirePassword?: boolean;
  requireReason?: boolean;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex min-h-[40vh] items-center justify-center bg-kx-canvas p-8">
      <Button variant={danger ? "danger" : "primary"} onClick={() => setOpen(true)}>
        Open confirm
      </Button>
      <ConfirmDialog
        open={open}
        danger={danger}
        requirePassword={requirePassword}
        requireReason={requireReason}
        title={danger ? "Delete employee?" : "Confirm action"}
        message="This pattern is ported from KAIONEX EMS ConfirmModal."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </div>
  );
}

export const Default: Story = {
  args: { open: true, title: "Confirm" },
  render: () => <Demo />,
};

export const DangerWithPassword: Story = {
  args: { open: true, title: "Delete" },
  render: () => <Demo danger requirePassword />,
};

export const WithReason: Story = {
  args: { open: true, title: "Revoke" },
  render: () => <Demo requireReason />,
};
