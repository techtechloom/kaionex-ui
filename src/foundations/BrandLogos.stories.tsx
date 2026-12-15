import type { Meta, StoryObj } from "@storybook/react";
import { LeafLogo, KaionexLogo, PoweredByTechloom, BRAND_ASSETS } from "./BrandLogos";

const meta = {
  title: "Foundations/Brand Logos",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Marks: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="space-y-3 rounded-kx-xl bg-[var(--color-charcoal)] p-6">
        <p className="text-xs uppercase tracking-wide text-kx-text-muted">
          On charcoal
        </p>
        <KaionexLogo height={36} />
        <div className="flex items-center gap-4">
          <KaionexLogo markOnly height={40} />
          <LeafLogo />
          <LeafLogo markOnly />
        </div>
        <PoweredByTechloom className="text-slate-400 hover:text-white" />
      </div>
      <div className="space-y-2 text-sm text-kx-text-muted">
        <p>
          Wordmark: <code>{BRAND_ASSETS.wordmark}</code>
        </p>
        <p>
          Triangle mark / favicon: <code>{BRAND_ASSETS.mark}</code>
        </p>
        <p>
          Techloom mark: <code>{BRAND_ASSETS.techloomMark}</code>
        </p>
      </div>
    </div>
  ),
};
