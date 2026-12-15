import type { Meta, StoryObj } from "@storybook/react";
import { AuthLayout } from "./AuthLayout";
import { TextInput } from "../components/FormInputs";
import { Button } from "../components/Button";

const meta = {
  title: "Shared Modules/AuthLayout",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <AuthLayout product="EMS">
      <form className="space-y-4">
        <TextInput label="Email" type="email" placeholder="you@company.com" />
        <TextInput label="Password" type="password" placeholder="••••••••" />
        <Button className="w-full">Sign in</Button>
      </form>
    </AuthLayout>
  ),
};
