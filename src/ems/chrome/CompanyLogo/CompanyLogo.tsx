import type { SVGProps } from "react";
import { cn } from "../../../utils/cn";

export type CompanyLogoSize =
  | "rail"
  | "sidebar"
  | "navbar"
  | "auth"
  | "nav"
  | "hero";

const sizeClass: Record<CompanyLogoSize, string> = {
  rail: "h-8 w-8",
  sidebar: "h-9 w-auto",
  navbar: "h-7 w-auto",
  auth: "h-10 w-auto",
  nav: "h-8 w-auto",
  hero: "h-14 w-auto",
};

/** KAIONEX triangle mark (SVG only). */
export function KaionexMarkSvg({
  className,
  ...rest
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="KAIONEX"
      className={cn("text-[var(--color-brand-primary)]", className)}
      {...rest}
    >
      <path
        fill="currentColor"
        d="M24 4 44 42H4L24 4zm0 10-12.5 22h25L24 14z"
      />
      <path fill="var(--color-charcoal)" d="M20 30h8l-4-8-4 8z" opacity="0.35" />
    </svg>
  );
}

export interface CompanyLogoProps {
  size?: CompanyLogoSize;
  className?: string;
  title?: string;
}

export function CompanyLogo({
  size = "sidebar",
  className,
  title = "KAIONEX",
}: CompanyLogoProps) {
  const dim = sizeClass[size] ?? sizeClass.sidebar;
  return (
    <KaionexMarkSvg
      className={cn(dim, className)}
      aria-label={title}
    />
  );
}