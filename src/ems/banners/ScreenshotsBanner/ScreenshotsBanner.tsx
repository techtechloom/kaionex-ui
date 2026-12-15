import {
  BannerDateField,
  BannerSecondaryAction,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconRefresh, IconX } from "../EmsIcons";

export interface ScreenshotsBannerUser {
  id: string;
  name?: string;
  email?: string;
}

export interface ScreenshotsBannerProps {
  countLabel?: string;
  selectedUserId?: string;
  onUserChange?: (userId: string) => void;
  users?: ScreenshotsBannerUser[];
  hideUserSelect?: boolean;
  dateFilter?: string;
  onDateChange?: (value: string) => void;
  onClearDate?: () => void;
  onRefresh?: () => void;
  className?: string;
}

export function ScreenshotsBanner({
  countLabel = "",
  selectedUserId = "",
  onUserChange,
  users = [],
  hideUserSelect = false,
  dateFilter = "",
  onDateChange,
  onClearDate,
  onRefresh,
  className,
}: ScreenshotsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="Screenshots"
      title="Screenshots"
      meta={countLabel || undefined}
      tools={
        <>
          {!hideUserSelect ? (
            <label className="flex min-w-[10rem] flex-col gap-1 rounded-kx-lg border border-kx-border bg-kx-surface px-3 py-2 text-xs text-kx-text-muted">
              <span className="font-medium">Employee</span>
              <select
                aria-label="Filter by employee"
                value={selectedUserId}
                onChange={(e) => onUserChange?.(e.target.value)}
                className="bg-transparent text-sm text-kx-text outline-none"
              >
                <option value="">All employees</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name || u.email}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <BannerDateField
            label="Date"
            value={dateFilter}
            onValueChange={onDateChange}
            ariaLabel="Filter by date"
          />
          {dateFilter && onClearDate ? (
            <BannerSecondaryAction onClick={onClearDate}>
              <IconX className="size-4" />
              Clear
            </BannerSecondaryAction>
          ) : null}
        </>
      }
      actions={
        onRefresh ? (
          <BannerSecondaryAction onClick={onRefresh}>
            <IconRefresh className="size-4" />
            Refresh
          </BannerSecondaryAction>
        ) : null
      }
    />
  );
}