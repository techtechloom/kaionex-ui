import { EmsPageBanner, type EmsPageBannerProps } from "../shared";

export type MeetingsBannerProps = Omit<
  EmsPageBannerProps,
  "title" | "primaryAction"
> & {
  query?: string;
  onQueryChange?: (value: string) => void;
  onNewMeeting?: () => void;
  hideNew?: boolean;
};

export function MeetingsBanner({
  query = "",
  onQueryChange,
  onNewMeeting,
  hideNew = false,
  ...rest
}: MeetingsBannerProps) {
  return (
    <EmsPageBanner
      title="Meetings"
      search={
        onQueryChange
          ? {
              value: query,
              onChange: onQueryChange,
              placeholder: "Search meetings…",
              "aria-label": "Search meetings",
            }
          : undefined
      }
      primaryAction={
        !hideNew && onNewMeeting
          ? { label: "+ New meeting", onClick: onNewMeeting }
          : undefined
      }
      aria-label="Meetings"
      {...rest}
    />
  );
}