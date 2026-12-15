import type {
  LabeledOption,
  MeetingDraft,
  MeetingFormValues,
  RecordFolderCard,
  RecordOverviewItem,
  TeamMember,
  UpcomingMeetingItem,
} from "./types";

export const sampleTeam: TeamMember[] = [
  { id: "u1", name: "Anya Silva", email: "anya@example.com", handle: "anya" },
  { id: "u2", name: "Dev Raj", email: "dev@example.com" },
  { id: "u3", name: "Maya Chen", email: "maya@example.com", handle: "maya" },
];

export const sampleMeetingTypes: LabeledOption[] = [
  { key: "standup", label: "Standups" },
  { key: "1on1", label: "1:1 notes" },
  { key: "workshop", label: "Workshops" },
];

export const sampleUpcomingMeetings: UpcomingMeetingItem[] = [
  {
    id: "m1",
    title: "Product sync",
    whenLabel: "Today · 2:00 PM",
    venueType: "virtual",
    venueDetail: "meet.example.com/abc",
    recurrenceLabel: "Weekly",
    attendees: sampleTeam.slice(0, 3),
    joiningLabel: "Anya Silva, Dev Raj +1 joining",
  },
  {
    id: "m2",
    title: "Client kickoff",
    whenLabel: "Wed · 10:30 AM",
    venueType: "physical",
    venueDetail: "Colombo HQ — Room B",
    attendees: sampleTeam.slice(0, 2),
    joiningLabel: "Anya Silva, Dev Raj joining",
  },
];

export const sampleMeetingDraft: MeetingDraft = {
  id: "draft-1",
  title: "Sprint review notes",
  meetingType: "workshop",
  meetingAt: "2026-03-10T14:30",
  notes: "Demo shipped; follow up on billing edge cases.",
  discussionPoints: ["Finalize QA checklist", "Schedule retro"],
  attendeeIds: ["u1", "u3"],
  isDraft: true,
  isNew: false,
};

export const sampleMeetingForm: MeetingFormValues = {
  title: "Weekly standup",
  venueType: "virtual",
  url: "https://meet.example.com/team",
  place: "",
  recurrence: "weekly",
  meetingAtLocal: "",
  timeLocal: "09:30",
  weekday: "1",
  dayOfMonth: "10",
  attendeeIds: ["u1", "u2"],
};

export const sampleFolders: RecordFolderCard[] = [
  { key: "standup", label: "Standups", count: 12 },
  { key: "1on1", label: "1:1 notes", count: 8 },
  { key: "workshop", label: "Workshops", count: 3 },
];

export const sampleRecords: RecordOverviewItem[] = [
  {
    id: "r1",
    title: "March sprint retro",
    meta: "Workshops · Mar 8, 2026",
    folderKey: "workshop",
    folderLabel: "Workshops",
    kind: "note",
    meetingAt: "2026-03-08",
  },
  {
    id: "r2",
    title: "Hiring panel notes",
    meta: "PDF · Mar 5, 2026",
    folderKey: "1on1",
    folderLabel: "1:1 notes",
    kind: "file",
    meetingAt: "2026-03-05",
  },
  {
    id: "r3",
    title: "Q1 planning deck",
    meta: "Drive link · Mar 1, 2026",
    folderKey: "standup",
    folderLabel: "Standups",
    kind: "link",
    meetingAt: "2026-03-01",
  },
];