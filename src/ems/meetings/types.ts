import type { ReactNode } from "react";
import type { LabeledOption } from "../shared";

export type { LabeledOption };

export interface TeamMember {
  id: string;
  name?: string;
  email?: string;
  handle?: string;
  profilePhoto?: string;
  avatarEmoji?: string;
}

export interface MeetingDraft {
  id: string | null;
  title: string;
  meetingType: string;
  meetingAt: string;
  notes: string;
  discussionPoints?: string[];
  attendeeIds: string[];
  hasReport?: boolean;
  reportName?: string;
  isDraft?: boolean;
  isNew?: boolean;
}

export interface MeetingFormValues {
  title: string;
  venueType: "virtual" | "physical";
  url: string;
  place: string;
  recurrence: string;
  meetingAtLocal: string;
  timeLocal: string;
  weekday: string;
  dayOfMonth: string;
  attendeeIds: string[];
}

export interface UpcomingMeetingItem {
  id: string;
  title: string;
  whenLabel: string;
  venueType: "virtual" | "physical";
  venueDetail?: string;
  recurrenceLabel?: string;
  attendees: TeamMember[];
  joiningLabel: string;
}

export interface RecordOverviewItem {
  id: string;
  title: string;
  meta: string;
  folderKey: string;
  folderLabel: string;
  kind: "file" | "note" | "link";
  meetingAt?: string;
}

export interface RecordFolderCard {
  key: string;
  label: string;
  count: number;
}

export interface MeetingsOverviewPanelProps {
  title?: string;
  subtitle?: string;
  records: RecordOverviewItem[];
  folders: RecordFolderCard[];
  loading?: boolean;
  query: string;
  onQueryChange: (value: string) => void;
  folder: string;
  onFolderChange: (value: string) => void;
  fileType?: string;
  onFileTypeChange?: (value: string) => void;
  dateRange?: string;
  onDateRangeChange?: (value: string) => void;
  view?: "grid" | "list";
  onViewChange?: (view: "grid" | "list") => void;
  onNewRecord?: () => void;
  onCreateFolder?: () => void;
  onAddLink?: () => void;
  onSelectRecord?: (id: string) => void;
  onEditRecord?: (id: string) => void;
  onDownloadRecord?: (id: string) => void;
  onDeleteRecord?: (id: string) => void;
  emptyState?: ReactNode;
}

export interface ConvertToTaskPayload {
  title: string;
  assigneeIds: string[];
  dueDate: string;
}

export interface RecordLinkFormValues {
  title: string;
  folder: string;
  description: string;
  url: string;
}