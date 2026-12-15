import type { Meta, StoryObj } from "@storybook/react";
import { typographyScale } from "./tokens";

const meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <div className="w-full max-w-2xl space-y-4">
      <h1 className="text-xl font-semibold">Typography</h1>
      <p className="font-kx-display text-3xl font-semibold">Display / DM Sans</p>
      <p className="text-base">
        Body copy for product interfaces across EMS, FMS, POS.
      </p>
      <p className="font-kx-mono text-sm text-kx-text-muted">
        Mono · {typographyScale.mono.fontFamily}
      </p>
    </div>
  ),
};
