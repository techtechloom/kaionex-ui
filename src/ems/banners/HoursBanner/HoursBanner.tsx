import type { BannerChip, BannerRangeOption } from "../types";
import {
  BannerPrimaryCta,
  BannerRangeToggle,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconDownload } from "../EmsIcons";

export interface HoursBannerProps {
  title?: string;
  rangeId?: string;
  rangeOptions?: BannerRangeOption[];
  onRangeChange?: (id: string) => void;
  chips?: BannerChip[];
  onExport?: () => void;
  showExport?: boolean;
  className?: string;
}

export function HoursBanner({
  title = "My hours",
  rangeId,
  rangeOptions = [],
  onRangeChange,
  chips = [],
  onExport,
  showExport = false,
  className,
}: HoursBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel={title}
      title={title}
      chips={chips}
      chipsAriaLabel="Hours summary"
      tools={
        <BannerRangeToggle
          rangeId={rangeId}
          rangeOptions={rangeOptions}
          onRangeChange={onRangeChange}
        />
      }
      actions={
        showExport && onExport ? (
          <BannerPrimaryCta onClick={onExport}>
            <IconDownload className="size-4" />
            Export CSV
          </BannerPrimaryCta>
        ) : null
      }
    />
  );
}