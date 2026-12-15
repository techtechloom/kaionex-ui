import type { Meta, StoryObj } from "@storybook/react";
import { TextInput, TextArea, SelectInput, Checkbox, Switch } from "./FormInputs";
import { PasswordInput } from "./PasswordInput";
import { FieldWrapper } from "./FormInputs";

const meta = {
  title: "Components/FormInputs",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Fields: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <TextInput label="Email" placeholder="you@company.com" />
      <FieldWrapper label="Password">
        <PasswordInput placeholder="••••••••" />
      </FieldWrapper>
      <TextArea label="Notes" placeholder="Optional notes" />
      <SelectInput
        label="Product"
        options={[
          { value: "ems", label: "EMS" },
          { value: "fms", label: "FMS" },
          { value: "pos", label: "POS" },
        ]}
      />
      <Checkbox label="Remember this device" defaultChecked />
      <Switch label="Email notifications" defaultChecked />
    </div>
  ),
};
