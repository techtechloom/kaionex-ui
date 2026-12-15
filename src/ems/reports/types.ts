import type { ReactNode } from "react";

export interface ReportUser {
  id: string;
  name?: string;
  email?: string;
  department?: string;
  role?: string;
}

export type ReportPresetId = "today" | "yesterday" | "week" | "month" | "custom";

export interface ReportKpi {
  label: string;
  value: ReactNode;
}

export interface ReportScopeBarProps {
  preset: ReportPresetId;
  onPresetChange?: (preset: ReportPresetId) => void;
  start: string;
  end: string;
  onStartChange?: (value: string) => void;
  onEndChange?: (value: string) => void;
  userId?: string;
  onUserIdChange?: (value: string) => void;
  users?: ReportUser[];
  department?: string;
  onDepartmentChange?: (value: string) => void;
  departments?: string[];
  showEmployee?: boolean;
  showDepartment?: boolean;
  onApply?: () => void;
  applying?: boolean;
  applyLabel?: string;
  extraActions?: ReactNode;
}

export interface CompareSeriesPoint {
  dateLabel: string;
  [key: string]: string | number;
}

export interface CompareChartData {
  employees: { userId: string; name: string }[];
  rows: CompareSeriesPoint[];
}

export interface ReportGoals {
  scorePercent: number;
  tasksPerDay: number;
  activeMinutesPerDay: number;
}

export interface CompanyReportSettings {
  reportGoals?: ReportGoals;
  showSriLankaHolidaysOnCalendar?: boolean;
  showGlobalMarketingDays?: boolean;
}