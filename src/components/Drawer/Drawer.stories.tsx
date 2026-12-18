import { useState, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Drawer } from "./Drawer";
import { Button } from "../Button";
import { TextInput, SelectInput, Checkbox } from "../FormInputs";

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

function Shell({
  children,
  label = "Open drawer",
}: {
  children: (api: { open: boolean; setOpen: (v: boolean) => void }) => ReactNode;
  label?: string;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-kx-canvas p-8">
      <Button onClick={() => setOpen(true)}>{label}</Button>
      {children({ open, setOpen })}
    </div>
  );
}

export const Default: Story = {
  args: { open: true, onClose: () => undefined },
  render: () => (
    <Shell>
      {({ open, setOpen }) => (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Filters"
          footer={
            <Button className="w-full" onClick={() => setOpen(false)}>
              Apply
            </Button>
          }
        >
          Drawer content for advanced filters and side panels.
        </Drawer>
      )}
    </Shell>
  ),
};

export const LeftSide: Story = {
  args: { open: true, onClose: () => undefined },
  render: () => (
    <Shell label="Open left drawer">
      {({ open, setOpen }) => (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          side="left"
          title="Navigation"
          footer={
            <Button variant="outline" className="w-full" onClick={() => setOpen(false)}>
              Close
            </Button>
          }
        >
          <p className="text-kx-text-muted">
            Use <code className="font-kx-mono text-xs">side=&quot;left&quot;</code> for
            secondary navigation or mobile menus.
          </p>
        </Drawer>
      )}
    </Shell>
  ),
};

export const WithForm: Story = {
  args: { open: true, onClose: () => undefined },
  render: () => (
    <Shell label="Edit filters">
      {({ open, setOpen }) => (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Employee filters"
          footer={
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setOpen(false)}>
                Reset
              </Button>
              <Button className="flex-1" onClick={() => setOpen(false)}>
                Apply filters
              </Button>
            </div>
          }
        >
          <div className="flex flex-col gap-4">
            <TextInput label="Search" placeholder="Name or employee ID" />
            <SelectInput
              label="Department"
              options={[
                { value: "all", label: "All departments" },
                { value: "eng", label: "Engineering" },
                { value: "ops", label: "Operations" },
              ]}
            />
            <SelectInput
              label="Status"
              options={[
                { value: "all", label: "Any status" },
                { value: "active", label: "Active" },
                { value: "on_leave", label: "On leave" },
              ]}
            />
            <Checkbox label="Include contractors" defaultChecked />
            <Checkbox label="Only clocked-in today" />
          </div>
        </Drawer>
      )}
    </Shell>
  ),
};

export const Wide: Story = {
  args: { open: true, onClose: () => undefined },
  render: () => (
    <Shell label="Open wide drawer">
      {({ open, setOpen }) => (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Record details"
          widthClassName="w-full max-w-xl"
          footer={
            <Button className="w-full" onClick={() => setOpen(false)}>
              Done
            </Button>
          }
        >
          <div className="space-y-3 text-sm text-kx-text-muted">
            <p>
              Wider drawers work for detail panes — summaries, activity timelines, and
              multi-column metadata.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-kx-lg border border-kx-border bg-kx-surface-sunken p-3">
                <p className="text-xs text-kx-text-subtle">Owner</p>
                <p className="font-medium text-kx-text">Ayesha Perera</p>
              </div>
              <div className="rounded-kx-lg border border-kx-border bg-kx-surface-sunken p-3">
                <p className="text-xs text-kx-text-subtle">Status</p>
                <p className="font-medium text-kx-text">In review</p>
              </div>
            </div>
          </div>
        </Drawer>
      )}
    </Shell>
  ),
};

export const NoFooter: Story = {
  args: { open: true, onClose: () => undefined },
  render: () => (
    <Shell label="Open info drawer">
      {({ open, setOpen }) => (
        <Drawer open={open} onClose={() => setOpen(false)} title="Quick tip">
          <p className="text-kx-text-muted">
            Footers are optional. Use a footerless drawer for read-only help content or
            notification previews.
          </p>
        </Drawer>
      )}
    </Shell>
  ),
};
