import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { MeetingsFilterBar } from "./MeetingsFilterBar";
import { DiscussionPointsList } from "./DiscussionPointsList";
import { UpcomingMeetingsWidget } from "./UpcomingMeetingsWidget";
import { MeetingFormModal } from "./MeetingFormModal";
import { MeetingDetailPanel } from "./MeetingDetailPanel";
import { MeetingsOverviewPanel } from "./MeetingsOverviewPanel";
import { ConvertToTaskModal } from "./ConvertToTaskModal";
import { RecordLinkModal } from "./RecordLinkModal";
import { CreateRecordFolderModal } from "./CreateRecordFolderModal";
import { MeetingsBanner } from "./MeetingsBanner";
import { RecordsBanner } from "./RecordsBanner";
import {
  sampleMeetingDraft,
  sampleMeetingForm,
  sampleMeetingTypes,
  sampleRecords,
  sampleFolders,
  sampleTeam,
  sampleUpcomingMeetings,
} from "./sampleData";

const meta = {
  title: "EMS/Meetings",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const FilterBar: Story = {
  render: () => {
    const [query, setQuery] = useState("");
    const [type, setType] = useState("");
    const [from, setFrom] = useState("2026-03-01");
    const [to, setTo] = useState("2026-03-15");
    return (
      <MeetingsFilterBar
        query={query}
        onQueryChange={setQuery}
        type={type}
        onTypeChange={setType}
        from={from}
        onFromChange={setFrom}
        to={to}
        onToChange={setTo}
        types={sampleMeetingTypes}
        onNewMeeting={() => undefined}
        showOverviewButton
        onOverview={() => undefined}
      />
    );
  },
};

export const Banners: Story = {
  render: () => (
    <div className="space-y-4">
      <MeetingsBanner query="" onQueryChange={() => undefined} onNewMeeting={() => undefined} />
      <RecordsBanner
        query=""
        onQueryChange={() => undefined}
        from="2026-03-01"
        onFromChange={() => undefined}
        to="2026-03-15"
        onToChange={() => undefined}
        onNewRecord={() => undefined}
      />
    </div>
  ),
};

export const UpcomingWidget: Story = {
  render: () => (
    <UpcomingMeetingsWidget
      items={sampleUpcomingMeetings}
      onViewAll={() => undefined}
    />
  ),
};

export const DiscussionPoints: Story = {
  render: () => {
    const [points, setPoints] = useState(sampleMeetingDraft.discussionPoints ?? [""]);
    return (
      <DiscussionPointsList
        points={points}
        draft={sampleMeetingDraft}
        onChange={setPoints}
        onConvertPointToTask={() => undefined}
      />
    );
  },
};

export const DetailPanel: Story = {
  render: () => {
    const [draft, setDraft] = useState(sampleMeetingDraft);
    return (
      <MeetingDetailPanel
        draft={draft}
        onChange={setDraft}
        team={sampleTeam}
        types={sampleMeetingTypes}
        onBack={() => undefined}
        onDiscard={() => undefined}
        onSaveDraft={() => undefined}
        onSaveMeeting={() => undefined}
      />
    );
  },
};

export const OverviewPanel: Story = {
  render: () => {
    const [query, setQuery] = useState("");
    const [folder, setFolder] = useState("");
    const [view, setView] = useState<"grid" | "list">("grid");
    return (
      <MeetingsOverviewPanel
        records={sampleRecords}
        folders={sampleFolders}
        query={query}
        onQueryChange={setQuery}
        folder={folder}
        onFolderChange={setFolder}
        view={view}
        onViewChange={setView}
        onNewRecord={() => undefined}
        onCreateFolder={() => undefined}
        onAddLink={() => undefined}
      />
    );
  },
};

export const Modals: Story = {
  render: () => {
    const [form, setForm] = useState(sampleMeetingForm);
    const [taskTitle, setTaskTitle] = useState("Follow up with design");
    const [assignees, setAssignees] = useState<string[]>(["u1"]);
    const [link, setLink] = useState({
      title: "",
      folder: "standup",
      description: "",
      url: "https://drive.google.com/example",
    });
    const [folderName, setFolderName] = useState("");
    return (
      <div className="space-y-6">
        <MeetingFormModal
          open
          form={form}
          onFormChange={setForm}
          team={sampleTeam}
          onClose={() => undefined}
          onSubmit={() => undefined}
        />
        <ConvertToTaskModal
          open
          pointText="Follow up with design"
          meetingTitle="Sprint review"
          taskTitle={taskTitle}
          onTaskTitleChange={setTaskTitle}
          assigneeIds={assignees}
          onToggleAssignee={(id) =>
            setAssignees((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
            )
          }
          dueDate=""
          onDueDateChange={() => undefined}
          team={sampleTeam}
          onConfirm={() => undefined}
          onCancel={() => undefined}
        />
        <RecordLinkModal
          open
          values={link}
          onValuesChange={setLink}
          folders={sampleMeetingTypes}
          onClose={() => undefined}
          onSubmit={() => undefined}
        />
        <CreateRecordFolderModal
          open
          name={folderName}
          onNameChange={setFolderName}
          onClose={() => undefined}
          onSubmit={() => undefined}
        />
      </div>
    );
  },
};