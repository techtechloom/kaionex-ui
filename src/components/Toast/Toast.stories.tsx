import type { Meta, StoryObj } from "@storybook/react";
import { ToastProvider, useToast, ToastViewport } from "./Toast";
import { Button } from "../Button";

const meta = {
  title: "Components/Toast",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

function Trigger() {
  const { push } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        onClick={() =>
          push({ title: "Saved", description: "Changes synced.", tone: "success" })
        }
      >
        Success toast
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() =>
          push({ title: "Failed", description: "Try again.", tone: "error" })
        }
      >
        Error toast
      </Button>
    </div>
  );
}

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <Trigger />
    </ToastProvider>
  ),
};

export const Static: Story = {
  render: () => (
    <ToastViewport
      items={[
        {
          id: "1",
          title: "Export ready",
          description: "Payroll CSV is ready to download.",
          tone: "info",
        },
        {
          id: "2",
          title: "Validation warning",
          tone: "warning",
        },
      ]}
    />
  ),
};
