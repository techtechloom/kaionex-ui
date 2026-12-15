import type { BannerChip } from "../types";
import {
  BannerGhostCta,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconRefresh } from "../EmsIcons";

export interface MyDocumentsBannerProps {
  chips?: BannerChip[];
  onRefresh?: () => void;
  refreshing?: boolean;
  className?: string;
}

export function MyDocumentsBanner({
  chips = [],
  onRefresh,
  refreshing = false,
  className,
}: MyDocumentsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="My documents"
      title="My documents"
      chips={chips}
      chipsAriaLabel="Document summary"
      actions={
        onRefresh ? (
          <BannerGhostCta
            onClick={onRefresh}
            disabled={refreshing}
            loading={refreshing}
          >
            <IconRefresh className="size-4" />
            {refreshing ? "Refreshing…" : "Refresh"}
          </BannerGhostCta>
        ) : null
      }
    />
  );
}