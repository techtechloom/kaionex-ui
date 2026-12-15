import type { ReactNode } from "react";
import { Avatar } from "../../components/Avatar";
import { cn } from "../../utils/cn";

export type BeaconStatus = "none" | "attention" | "excused";

export interface BeaconAvatarBadgeProps {
  name: string;
  src?: string;
  status?: BeaconStatus;
  statusLabel?: string;
  children?: ReactNode;
  className?: string;
}

const ring: Record<BeaconStatus, string> = {
  none: "",
  attention: "ring-2 ring-kx-warning ring-offset-2 ring-offset-kx-canvas",
  excused: "ring-2 ring-kx-text-subtle ring-offset-2 ring-offset-kx-canvas",
};

export function BeaconAvatarBadge({
  name,
  src,
  status = "none",
  statusLabel,
  children,
  className,
}: BeaconAvatarBadgeProps) {
  return (
    <span className={cn("relative inline-flex", className)}>
      <Avatar
        name={name}
        src={src}
        className={cn("shrink-0", ring[status])}
        size="md"
      />
      {status !== "none" ? (
        <span
          className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-kx-warning ring-2 ring-kx-canvas"
          title={statusLabel}
          aria-label={statusLabel ?? "Beacon active"}
        />
      ) : null}
      {children}
    </span>
  );
}