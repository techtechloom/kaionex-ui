import {
  BannerPrimaryCta,
  BannerSearchField,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconPlus } from "../EmsIcons";

export interface MeetingsBannerProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  onNewMeeting?: () => void;
  hideNew?: boolean;
  className?: string;
}

export function MeetingsBanner({
  query = "",
  onQueryChange,
  onNewMeeting,
  hideNew = false,
  className,
}: MeetingsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="Meetings"
      title="Meetings"
      tools={
        <BannerSearchField
          value={query}
          onValueChange={onQueryChange}
          placeholder="Search meetings…"
          ariaLabel="Search meetings"
        />
      }
      actions={
        !hideNew && onNewMeeting ? (
          <BannerPrimaryCta onClick={onNewMeeting}>
            <IconPlus className="size-4" />
            New meeting
          </BannerPrimaryCta>
        ) : null
      }
    />
  );
}