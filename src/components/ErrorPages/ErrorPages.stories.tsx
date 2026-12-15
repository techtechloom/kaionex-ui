import type { Meta, StoryObj } from "@storybook/react";
import { ForbiddenPage, NotFoundPage, ServerErrorPage } from "./ErrorPages";

const meta = {
  title: "Components/ErrorPages",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Forbidden: Story = {
  render: () => <ForbiddenPage />,
};

export const NotFound: Story = {
  render: () => <NotFoundPage />,
};

export const ServerError: Story = {
  render: () => <ServerErrorPage />,
};
