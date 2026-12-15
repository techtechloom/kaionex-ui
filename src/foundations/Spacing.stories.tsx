import type { Meta, StoryObj } from "@storybook/react";
import { spacingScale } from "./tokens";

const meta = {
  title: "Foundations/Spacing",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <div className="w-full max-w-2xl space-y-3">
      <h1 className="text-xl font-semibold">Spacing</h1>
      {Object.entries(spacingScale).map(([key, value]) => (
        <div key={key} className="flex items-center gap-3 text-sm">
          <span className="w-10 font-mono text-kx-text-muted">{key}</span>
          <span
            className="h-3 rounded bg-[var(--color-brand-primary)]"
            style={{ width: value }}
          />
          <span className="font-mono text-xs text-kx-text-subtle">{value}</span>
        </div>
      ))}
    </div>
  ),
};
