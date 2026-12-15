import type { ReportScopeBarProps, ReportUser } from "./types";
import type { AttendanceDayRow } from "./AttendanceReportPanel";
import type { LeaveRow } from "./LeaveReportPanel";
import type { ProductivityRow } from "./ProductivityReportPanel";

export const sampleReportUsers: ReportUser[] = [
  { id: "u1", name: "Anya Silva", email: "anya@example.com", department: "Engineering", role: "employee" },
  { id: "u2", name: "Dev Raj", email: "dev@example.com", department: "Engineering", role: "manager" },
  { id: "u3", name: "Maya Chen", email: "maya@example.com", department: "Operations", role: "employee" },
];

export const sampleReportScope: ReportScopeBarProps = {
  preset: "week",
  start: "2026-03-03",
  end: "2026-03-09",
  userId: "",
  users: sampleReportUsers,
  showEmployee: true,
  applyLabel: "Generate",
};

export const sampleAttendanceRows: AttendanceDayRow[] = [
  {
    id: "a1",
    date: "2026-03-09",
    name: "Anya Silva",
    email: "anya@example.com",
    hoursText: "7h 45m",
    accumulatedSec: 27900,
    checkInText: "08:52 AM",
    checkOutText: "05:01 PM",
    late: false,
  },
  {
    id: "a2",
    date: "2026-03-09",
    name: "Dev Raj",
    email: "dev@example.com",
    hoursText: "6h 10m",
    accumulatedSec: 22200,
    checkInText: "09:14 AM",
    checkOutText: "04:30 PM",
    late: true,
    lateText: "14m late",
  },
];

export const sampleLeaveRows: LeaveRow[] = [
  {
    id: "l1",
    name: "Maya Chen",
    email: "maya@example.com",
    type: "casual",
    status: "APPROVED",
    startDate: "2026-03-06",
    endDate: "2026-03-06",
    dayUnits: 1,
    reason: "Family appointment",
  },
];

export const sampleProductivityRows: ProductivityRow[] = [
  { id: "p1", date: "2026-03-09", name: "Anya Silva", score: 86, tasksCompleted: 5, activeMinutes: 412 },
  { id: "p2", date: "2026-03-08", name: "Anya Silva", score: 79, tasksCompleted: 4, activeMinutes: 380 },
];