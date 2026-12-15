import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ChatListFilters } from "./ChatListFilters";
import { ChatSafetyNotice } from "./ChatSafetyNotice";
import { CreateChatModal } from "./CreateChatModal";
import { ChatCallModal } from "./ChatCallModal";
import { DetailsStep } from "./DetailsStep";
import { MemberChips } from "./MemberChips";
import { MemberRow } from "./MemberRow";
import { StepIndicator } from "./StepIndicator";
import { TypeStep } from "./TypeStep";
import type { ChatPerson } from "./types";

const meta = {
  title: "EMS/Chat",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const samplePeople: ChatPerson[] = [
  {
    id: "1",
    name: "Asha Perera",
    email: "asha@company.com",
    role: "Engineer",
    department: "Product",
  },
  {
    id: "2",
    name: "Ravi Silva",
    email: "ravi@company.com",
    role: "Designer",
    department: "Brand",
  },
];

export const FiltersAndSafety: Story = {
  render: function Render() {
    const [filter, setFilter] = useState<"all" | "unread" | "direct" | "channels">("all");
    const [dismissed, setDismissed] = useState(false);
    return (
      <div className="mx-auto max-w-md space-y-4 bg-kx-canvas p-4">
        {!dismissed ? <ChatSafetyNotice onDismiss={() => setDismissed(true)} /> : null}
        <ChatListFilters value={filter} onChange={setFilter} />
      </div>
    );
  },
};

export const MembersAndSteps: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<Set<string>>(new Set(["1"]));
    const members = samplePeople.filter((p) => selected.has(p.id));
    return (
      <div className="mx-auto max-w-md space-y-6 bg-kx-canvas p-4">
        <StepIndicator step={2} />
        <MemberChips
          members={members}
          onRemove={(id) =>
            setSelected((prev) => {
              const next = new Set(prev);
              next.delete(id);
              return next;
            })
          }
        />
        <div className="space-y-1">
          {samplePeople.map((user) => (
            <MemberRow
              key={user.id}
              user={user}
              selected={selected.has(user.id)}
              onToggle={(id) =>
                setSelected((prev) => {
                  const next = new Set(prev);
                  if (next.has(id)) next.delete(id);
                  else next.add(id);
                  return next;
                })
              }
            />
          ))}
        </div>
      </div>
    );
  },
};

export const CreateWizardShell: Story = {
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const [open, setOpen] = useState(true);
    const [step, setStep] = useState(1);
    const [kind, setKind] = useState("group");
    const [name, setName] = useState("");
    return (
      <CreateChatModal
        open={open}
        onClose={() => setOpen(false)}
        title="New group"
        step={step}
        showBack={step > 1}
        showNext={step < 3}
        showCreate={step === 3}
        onBack={() => setStep((s) => Math.max(1, s - 1))}
        onNext={() => setStep((s) => Math.min(3, s + 1))}
        onCreate={() => setOpen(false)}
        createLabel="Create group"
        nextDisabled={step === 1 && !kind}
        createDisabled={!name.trim()}
        footerHint={step === 3 && !name.trim() ? "Enter a group name to continue." : undefined}
      >
        {step === 1 ? <TypeStep kind={kind} onSelectKind={setKind} /> : null}
        {step === 2 ? (
          <p className="text-sm text-kx-text-muted">Members step content supplied by host app.</p>
        ) : null}
        {step === 3 ? (
          <DetailsStep kind={kind} name={name} onName={setName} description="" onDescription={() => undefined} />
        ) : null}
      </CreateChatModal>
    );
  },
};

export const CallModal: Story = {
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const [open, setOpen] = useState(true);
    const [customUrl, setCustomUrl] = useState("https://meet.google.com/abc-defg-hij");
    return (
      <ChatCallModal
        open={open}
        onClose={() => setOpen(false)}
        title="Asha Perera"
        subtitle="Direct message"
        phone="+94 77 123 4567"
        telHref="tel:+94771234567"
        videoProviders={[
          {
            id: "meet",
            label: "Google Meet",
            description: "Start an instant Meet link",
            url: "https://meet.google.com/new",
          },
        ]}
        recentLinks={["https://teams.microsoft.com/l/meetup-join/example"]}
        customUrl={customUrl}
        onCustomUrlChange={setCustomUrl}
        onOpenLink={() => undefined}
        onCopyLink={() => undefined}
      />
    );
  },
};