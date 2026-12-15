/**
 * EMS presentational catalog — ported from ems-fresh into Leaf UI.
 * Banner collisions are resolved by preferring `./banners` as the canonical set.
 */

export * from "./shared";
export * from "./banners";
export * from "./auth";
export { SuccessToast } from "./SuccessToast";
export type { SuccessToastProps } from "./SuccessToast";

// Chrome (avoid KAIONEX_PRODUCTS / KaionexProduct clash with ./modules)
export {
  PageLoading,
  hasPageLoading,
  PAGE_LOADING_EVENT,
  RouteProgress,
  startRouteProgress,
  ROUTE_PROGRESS_EVENT,
  SystemUpdateBanner,
  ErrorBoundary,
  BrandLogo,
  BrandLogoMark,
  CompanyLogo,
  KaionexMarkSvg,
  KaionexProductLauncher,
  LoginProductShowcase,
  NotificationDrawer,
  AnnouncementPopup,
} from "./chrome";
export type {
  PageLoadingProps,
  RouteProgressProps,
  RouteProgressPhase,
  SystemUpdateBannerProps,
  ErrorBoundaryProps,
  BrandLogoProps,
  CompanyLogoProps,
  CompanyLogoSize,
  KaionexProductLauncherProps,
  KaionexProductLauncherVariant,
  LoginProductShowcaseProps,
  NotificationDrawerProps,
  AnnouncementPopupProps,
} from "./chrome";
export {
  KAIONEX_PRODUCTS as EMS_LAUNCHER_PRODUCTS,
} from "./chrome";
export type { KaionexProduct as EmsLauncherProduct } from "./chrome";

export * from "./chat";
export * from "./credentials";

// Documents — alias banner to avoid clash with banners/DocumentsBanner
export {
  DocumentsBanner as DocumentsLibraryBanner,
} from "./documents";
export type { DocumentsBannerProps as DocumentsLibraryBannerProps } from "./documents";
export {
  FolderNameModal,
  LibraryFolderItem,
  FileLibraryToolbar,
  FilePicker,
  FilePreview,
  FileGlyph,
  ToolbarSelect,
} from "./documents";
export type {
  FolderNameModalProps,
  LibraryFolderItemProps,
  FileLibraryToolbarProps,
  FilePickerProps,
  FilePreviewProps,
} from "./documents";

// Meetings — skip duplicate banner exports (use banners/*)
export {
  MeetingsFilterBar,
  DiscussionPointsList,
  UpcomingMeetingsWidget,
  MeetingFormModal,
  MeetingDetailPanel,
  MeetingsOverviewPanel,
  ConvertToTaskModal,
  RecordLinkModal,
  CreateRecordFolderModal,
} from "./meetings";
export type {
  MeetingsFilterBarProps,
  DiscussionPointsListProps,
  UpcomingMeetingsWidgetProps,
  MeetingFormModalProps,
  MeetingDetailPanelProps,
  MeetingsOverviewPanelProps,
  ConvertToTaskModalProps,
  RecordLinkModalProps,
  CreateRecordFolderModalProps,
} from "./meetings";

// Reports — skip duplicate ReportsBanner
export {
  ReportScopeBar,
  ReportDataTable,
  ReportChartControls,
  ReportPanelLayout,
  AttendanceReportPanel,
  LeaveReportPanel,
  ProductivityReportPanel,
  WorkOutputReportPanel,
  SecuritySummaryReportPanel,
} from "./reports";
export type {
  ReportScopeBarProps,
  ReportChartControlsProps,
  AttendanceReportPanelProps,
  LeaveReportPanelProps,
  ProductivityReportPanelProps,
  WorkOutputReportPanelProps,
  SecuritySummaryReportPanelProps,
} from "./reports";

export * from "./gamification";
export * from "./employee";
export * from "./dashboard";

// Activity — only chart; banners live under ./banners
export { ActivityLineChart } from "./activity";
export type { ActivityLineChartProps } from "./activity";
