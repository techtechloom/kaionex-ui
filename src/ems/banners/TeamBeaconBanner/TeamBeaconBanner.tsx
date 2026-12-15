import { Button } from "../../../components/Button";
import { cn } from "../../../utils/cn";
import { IconAlertTriangle } from "../EmsIcons";

export interface TeamBeaconItem {
  id: string;
  personName?: string;
  reason?: string;
  locationLabel?: string;
}

export interface TeamBeaconBannerProps {
  beacons?: TeamBeaconItem[];
  busyId?: string;
  error?: string;
  onAcknowledge?: (beacon: TeamBeaconItem) => void;
  onAssist?: (beacon: TeamBeaconItem) => void;
  className?: string;
}

export function TeamBeaconBanner({
  beacons = [],
  busyId = "",
  error,
  onAcknowledge,
  onAssist,
  className,
}: TeamBeaconBannerProps) {
  if (!beacons.length) return null;

  return (
    <div className={cn("space-y-2 px-3 pt-3 sm:px-6 lg:px-8", className)} role="alert">
      {beacons.map((beacon) => {
        const busy = busyId === beacon.id;
        const name = beacon.personName || "Teammate";
        const reason = beacon.reason || "Urgent assist required.";
        return (
          <div
            key={beacon.id}
            className="flex flex-col gap-3 rounded-kx-xl border border-kx-error/50 bg-kx-error-muted px-4 py-3 text-kx-text shadow-kx-md sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <IconAlertTriangle className="mt-0.5 size-5 shrink-0 animate-pulse text-kx-error" />
              <div className="min-w-0">
                <p className="text-sm font-bold tracking-tight text-kx-text">
                  Critical SOS · {name}
                </p>
                <p className="mt-0.5 text-sm text-kx-text-muted">
                  {reason}
                  {beacon.locationLabel ? ` · ${beacon.locationLabel}` : ""}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={busy}
                loading={busy}
                onClick={() => onAcknowledge?.(beacon)}
              >
                Acknowledge
              </Button>
              <Button
                variant="danger"
                size="sm"
                disabled={busy}
                onClick={() => onAssist?.(beacon)}
              >
                Assist
              </Button>
            </div>
          </div>
        );
      })}
      {error ? <p className="text-xs text-kx-error">{error}</p> : null}
    </div>
  );
}