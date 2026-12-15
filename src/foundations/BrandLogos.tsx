import type { HTMLAttributes, SVGProps } from "react";

export interface KaionexLogoProps extends SVGProps<SVGSVGElement> {
  markOnly?: boolean;
}

export function IonLogo({
  markOnly = false,
  className = "",
  ...rest
}: KaionexLogoProps) {
  return (
    <span
      className={["inline-flex items-center gap-2 text-kx-text", className].join(
        " ",
      )}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden {...rest}>
        <rect width="32" height="32" rx="8" fill="var(--color-brand-primary)" />
        <path
          fill="#fff"
          d="M9 7h5v18H9V7zm9 6c0-3.314 2.686-6 6-6h1.25v4.5H24c-.828 0-1.5.672-1.5 1.5V25H18V13z"
        />
        <circle cx="25" cy="8" r="2.5" fill="#0C111D" />
      </svg>
      {!markOnly ? (
        <span className="text-sm font-semibold tracking-tight">Ion UI</span>
      ) : null}
    </span>
  );
}

/** @deprecated Prefer IonLogo — kept for KAIONEX product shell branding. */
export function KaionexLogo({
  markOnly = false,
  className = "",
  ...rest
}: KaionexLogoProps) {
  return (
    <span
      className={["inline-flex items-center gap-2 text-kx-text", className].join(
        " ",
      )}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden {...rest}>
        <rect width="32" height="32" rx="8" fill="var(--color-brand-primary)" />
        <path
          d="M8 22V10h3.2l4.2 7.4V10H19v12h-3.1l-4.3-7.5V22H8zm14.5-12h3.2v12h-3.2V10z"
          fill="#fff"
        />
      </svg>
      {!markOnly ? (
        <span className="text-sm font-semibold tracking-tight">KAIONEX</span>
      ) : null}
    </span>
  );
}

export interface PoweredByTechloomProps
  extends HTMLAttributes<HTMLAnchorElement> {
  href?: string;
}

export function PoweredByTechloom({
  href = "https://techloom.ai",
  className = "",
  ...rest
}: PoweredByTechloomProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={[
        "inline-flex items-center gap-2 text-xs text-kx-text-muted transition-colors hover:text-kx-text",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <span
        className="flex size-5 items-center justify-center rounded bg-[var(--color-charcoal)] text-[9px] font-bold text-white"
        aria-hidden
      >
        T
      </span>
      <span>
        Powered by <span className="font-medium text-kx-text">Techloom.ai</span>
      </span>
    </a>
  );
}

export const brandColors = {
  primary: "#00925F",
  charcoal: "#0C111D",
} as const;
