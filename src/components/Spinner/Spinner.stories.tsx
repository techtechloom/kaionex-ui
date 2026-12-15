import type { Meta, StoryObj } from "@storybook/react";
import { Spinner, PageLoader } from "./Spinner";
import { Button } from "../Button";

const meta = {
  title: "Components/Spinner",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Inline: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" className="text-[var(--color-brand-primary)]" />
      <Button leftIcon={<Spinner size="sm" />}>Saving</Button>
    </div>
  ),
};

export const Page: Story = {
  render: () => <PageLoader label="Loading dashboard…" />,
};
