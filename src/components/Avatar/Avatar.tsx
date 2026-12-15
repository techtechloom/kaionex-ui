import { useEffect, useState, type HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  name?: string;
  src?: string | null;
  emoji?: string;
  size?: AvatarSize;
  ring?: boolean;
}

const sizeClass: Record<AvatarSize, string> = {
  xs: "size-6 text-[10px]",
  sm: "size-10 text-sm",
  md: "size-14 text-xl",
  lg: "size-24 text-3xl",
  xl: "size-32 text-4xl",
};

function initials(name?: string) {
  if (!name?.trim()) return "?";
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

/** Profile avatar ported from EMS ProfileAvatar — photo, emoji, or initials. */
export function Avatar({
  name,
  src,
  emoji,
  size = "md",
  ring = false,
  className,
  ...rest
}: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const showPhoto = Boolean(src) && !imgFailed;

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-charcoal)] font-bold text-white",
        sizeClass[size],
        ring && "ring-4 ring-kx-surface-raised shadow-kx-md",
        className,
      )}
      aria-hidden={!name}
      aria-label={name ? `Avatar for ${name}` : undefined}
      {...rest}
    >
      {showPhoto ? (
        <img
          src={src!}
          alt=""
          className="size-full object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="flex size-full items-center justify-center leading-none">
          {emoji || initials(name)}
        </span>
      )}
    </div>
  );
}
