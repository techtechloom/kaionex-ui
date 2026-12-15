import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { OtpInput } from "./OtpInput";

const meta = {
  title: "Shared Modules/OtpInput",
  component: OtpInput,
} satisfies Meta<typeof OtpInput>;

export default meta;
type Story = StoryObj<typeof meta>;

function OtpDemo() {
  const [value, setValue] = useState("");
  return (
    <div className="space-y-3">
      <p className="text-sm text-kx-text-muted">Enter the 6-digit code</p>
      <OtpInput value={value} onChange={setValue} />
    </div>
  );
}

export const Default: Story = {
  args: {
    value: "",
    onChange: () => undefined,
  },
  render: () => <OtpDemo />,
};
