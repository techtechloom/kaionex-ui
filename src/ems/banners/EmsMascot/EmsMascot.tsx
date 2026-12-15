import type { SVGProps } from "react";
import { cn } from "../../../utils/cn";

/** Presentational EMS helper mascot (inline SVG). */
export function EmsMascotSvg({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-full", className)}
      role="img"
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id="ems-mascot-g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-brand-primary)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="url(#ems-mascot-g)" opacity="0.15" />
      <rect x="16" y="20" width="32" height="28" rx="10" fill="var(--color-charcoal)" />
      <circle cx="26" cy="32" r="4" fill="#fff" />
      <circle cx="38" cy="32" r="4" fill="#fff" />
      <circle cx="26" cy="32" r="1.5" fill="var(--color-brand-primary)" />
      <circle cx="38" cy="32" r="1.5" fill="var(--color-brand-primary)" />
      <path
        d="M24 40c2 3 6 3 8 3s6 0 8-3"
        fill="none"
        stroke="var(--color-brand-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 12v6M22 14l3 5M42 14l-3 5"
        stroke="var(--color-brand-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}