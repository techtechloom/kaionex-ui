import type { Meta, StoryObj } from "@storybook/react";
import { brandTokens, statusTokens } from "./tokens";

const meta = {
  title: "Foundations/Colors",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Palette: Story = {
  render: () => (
    <div className="w-full max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-kx-text">Colors</h1>
        <p className="text-sm text-kx-text-muted">
          Brand primary #00925F and charcoal #0C111D with semantic status tokens.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            ["Brand Primary", brandTokens.primary],
            ["Charcoal", brandTokens.charcoal],
            ...Object.entries(statusTokens),
          ] as Array<[string, string]>
        ).map(([name, hex]) => (
          <div
            key={name}
            className="flex items-center gap-3 rounded-kx-lg border border-kx-border p-3"
          >
            <span
              className="size-12 rounded-kx-md border border-kx-border"
              style={{ backgroundColor: hex }}
            />
            <div>
              <p className="text-sm font-medium capitalize text-kx-text">{name}</p>
              <p className="font-mono text-xs text-kx-text-muted">{hex}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};
