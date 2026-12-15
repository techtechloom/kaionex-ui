import type { HTMLAttributes, ImgHTMLAttributes } from "react";

/** Storybook / static-hosted paths (also under `.storybook/static/brand`). */
export const BRAND_ASSETS = {
  mark: "/brand/kaionex-mark.png",
  wordmark: "/brand/kaionex-wordmark.png",
  favicon: "/favicon.png",
  techloomMark: "/brand/techloom-mark.svg",
} as const;

export interface IonBrandLogoProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  /** Show triangle mark only (no wordmark / word label). */
  markOnly?: boolean;
  /** Optional height override (width scales automatically). */
  height?: number | string;
}

export function LeafLogo({
  markOnly = false,
  className = "",
  height = 28,
  ...rest
}: IonBrandLogoProps) {
  return (
    <span
      className={["inline-flex items-center gap-2 text-kx-text", className].join(
        " ",
      )}
    >
      <img
        src={BRAND_ASSETS.mark}
        alt=""
        height={height}
        className="w-auto object-contain"
        style={{ height }}
        aria-hidden
        {...rest}
      />
      {!markOnly ? (
        <span className="text-sm font-semibold tracking-tight">Leaf UI</span>
      ) : null}
    </span>
  );
}

/** @deprecated Use LeafLogo */
export const IonLogo = LeafLogo;

/** Full KAIONEX wordmark, or triangle mark when `markOnly`. */
export function KaionexLogo({
  markOnly = false,
  className = "",
  height = markOnly ? 28 : 22,
  ...rest
}: IonBrandLogoProps) {
  return (
    <span className={["inline-flex items-center", className].join(" ")}>
      <img
        src={markOnly ? BRAND_ASSETS.mark : BRAND_ASSETS.wordmark}
        alt="KAIONEX"
        height={height}
        className="w-auto object-contain"
        style={{ height }}
        {...rest}
      />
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
      <span>Powered by</span>
      <img
        src={BRAND_ASSETS.techloomMark}
        alt="Techloom.ai"
        className="h-5 w-5 object-contain"
      />
    </a>
  );
}

export const brandColors = {
  primary: "#00925F",
  charcoal: "#0C111D",
} as const;
