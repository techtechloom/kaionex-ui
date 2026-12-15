import type { ReactNode } from "react";
import {
  BannerChipRow,
  BannerPrimaryCta,
  BannerStatChip,
  MinimalBannerShell,
} from "../BannerShell";
import { IconPlus } from "../EmsIcons";

export interface EmployeeLeaveBannerProps {
  displayName?: string;
  available?: number;
  used?: number;
  beforeMarch31?: number;
  loading?: boolean;
  tabsNav?: ReactNode;
  onRequestMakeup?: () => void;
  onApplyLeave?: () => void;
  className?: string;
}

export function EmployeeLeaveBanner({
  displayName = "there",
  available = 0,
  used = 0,
  beforeMarch31 = 0,
  loading = false,
  tabsNav,
  onRequestMakeup,
  onApplyLeave,
  className,
}: EmployeeLeaveBannerProps) {
  return (
    <MinimalBannerShell
      className={className}
      ariaLabel="Leave balance"
      greeting={`Hello, ${displayName}!`}
      summary={
        <BannerChipRow ariaLabel="Leave balance summary">
          <BannerStatChip value={loading ? "…" : available} label="available" />
          <BannerStatChip value={loading ? "…" : used} label="used" />
          <BannerStatChip
            value={loading ? "…" : beforeMarch31}
            label="before Mar 31"
          />
        </BannerChipRow>
      }
      tabsNav={tabsNav}
      actions={
        <>
          <BannerPrimaryCta onClick={onRequestMakeup}>
            <IconPlus className="size-4" />
            <span className="hidden sm:inline">Request makeup hours</span>
            <span className="sm:hidden">Makeup</span>
          </BannerPrimaryCta>
          <BannerPrimaryCta onClick={onApplyLeave}>
            <IconPlus className="size-4" />
            <span className="hidden sm:inline">Apply leave</span>
            <span className="sm:hidden">Leave</span>
          </BannerPrimaryCta>
        </>
      }
    />
  );
}