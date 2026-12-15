import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

const BADGE_GLYPH: Record<string, string> = {
  Brain: "🧠",
  Zap: "⚡",
  Sun: "☀️",
  CheckCircle: "✓",
  Award: "🏅",
  Trophy: "🏆",
  Flame: "🔥",
  Target: "🎯",
  Lock: "🔒",
  Users: "👥",
};

export interface BadgeIconProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string;
}

export function BadgeIcon({ name, className, ...rest }: BadgeIconProps) {
  const glyph = (name && BADGE_GLYPH[name]) || "🏅";
  return (
    <span
      className={cn("inline-flex items-center justify-center leading-none", className)}
      aria-hidden
      {...rest}
    >
      {glyph}
    </span>
  );
}