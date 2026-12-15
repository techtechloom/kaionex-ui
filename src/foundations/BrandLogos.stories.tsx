import type { Meta, StoryObj } from "@storybook/react";
import { IonLogo, KaionexLogo, PoweredByTechloom } from "./BrandLogos";

const meta = {
  title: "Foundations/Brand Logos",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Marks: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <IonLogo />
      <IonLogo markOnly />
      <KaionexLogo />
      <PoweredByTechloom />
    </div>
  ),
};
