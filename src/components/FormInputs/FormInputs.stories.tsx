import type { Meta, StoryObj } from "@storybook/react";
import {
  TextInput,
  TextArea,
  SelectInput,
  Checkbox,
  Switch,
  FieldWrapper,
} from "./FormInputs";
import { PasswordInput } from "./PasswordInput";

const meta = {
  title: "Components/FormInputs",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Fields: Story = {
  name: "All fields",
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

export const Validation: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <TextInput
        label="Work email"
        defaultValue="not-an-email"
        error="Enter a valid company email address."
      />
      <FieldWrapper label="Password" error="Use at least 8 characters.">
        <PasswordInput defaultValue="123" aria-invalid />
      </FieldWrapper>
      <TextArea
        label="Description"
        defaultValue="Too short"
        error="Add a bit more detail (min 20 characters)."
      />
      <SelectInput
        label="Department"
        error="Select a department to continue."
        options={[
          { value: "", label: "Choose…" },
          { value: "ops", label: "Operations" },
          { value: "eng", label: "Engineering" },
        ]}
        defaultValue=""
      />
    </div>
  ),
};

export const WithHints: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <TextInput
        label="Employee ID"
        placeholder="EMP-1042"
        hint="Shown on payslips and attendance reports."
      />
      <TextArea
        label="Shift note"
        placeholder="What did you work on today?"
        hint="Visible to your manager after you clock out."
      />
      <SelectInput
        label="Timezone"
        hint="Used for attendance cut-off times."
        options={[
          { value: "Asia/Colombo", label: "Asia/Colombo" },
          { value: "UTC", label: "UTC" },
        ]}
      />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <TextInput label="Locked field" defaultValue="Read only value" disabled />
      <SelectInput
        label="Plan"
        disabled
        options={[{ value: "pro", label: "Pro" }]}
        defaultValue="pro"
      />
      <Checkbox label="Required policy" defaultChecked disabled />
      <Switch label="Feature flag" defaultChecked disabled />
    </div>
  ),
};

export const CheckboxesAndSwitches: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-kx-xl border border-kx-border bg-kx-surface-raised p-5">
      <p className="text-sm font-medium text-kx-text">Notification preferences</p>
      <Checkbox label="Desktop push" defaultChecked />
      <Checkbox label="Email digest" />
      <Checkbox label="SMS alerts" />
      <div className="my-1 h-px bg-kx-border" />
      <Switch label="Quiet hours" />
      <Switch label="Mention only" defaultChecked />
    </div>
  ),
};
