import { IconCloud, IconLink } from "../icons";
import { cn } from "../../utils/cn";
import { GLYPH_LABELS, isLinkKind, type FileGlyphKind } from "./fileLibraryUtils";

export interface FileGlyphProps {
  kind?: FileGlyphKind | string;
  size?: "sm" | "lg";
}

function DriveMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="#0F9D58" d="M1.6 18.4 8.7 5.2h4.4L6 18.4z" />
      <path fill="#4285F4" d="M10.9 5.2h4.4l7.1 13.2h-4.4z" />
      <path fill="#F4B400" d="M6 18.4h12l2.2 4.1H3.8z" />
    </svg>
  );
}

function ProtonMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <rect width="24" height="24" rx="6" fill="#6D4AFF" />
      <path
        fill="#fff"
        d="M8.4 5.6h5.15c2.72 0 4.55 1.62 4.55 4.18 0 2.6-1.86 4.22-4.58 4.22H11.1V18.4H8.4V5.6zm2.7 2.15v4.08h2.28c1.28 0 2.08-.78 2.08-2.04s-.8-2.04-2.08-2.04H11.1z"
      />
    </svg>
  );
}

export function FileGlyph({ kind = "file", size = "lg" }: FileGlyphProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        size === "sm" ? "size-8" : "size-11",
      )}
      aria-hidden
    >
      {kind === "folder" ? (
        <span
          className={cn(
            "relative flex w-full flex-col",
            size === "sm" ? "h-7" : "h-10",
          )}
        >
          <span className="h-2 w-5 rounded-t-kx-sm bg-kx-warning/80" />
          <span className="mt-0.5 flex flex-1 flex-col rounded-kx-md rounded-tl-none border border-kx-warning/60 bg-kx-warning/20 p-1">
            <span className="mb-0.5 h-1 w-3/4 rounded bg-kx-surface-raised/80" />
            <span className="h-1 w-2/3 rounded bg-kx-surface-raised/60" />
          </span>
        </span>
      ) : isLinkKind(kind) ? (
        <span
          className={cn(
            "flex size-full items-center justify-center rounded-kx-md border border-kx-border bg-kx-surface text-[var(--color-brand-primary)]",
          )}
        >
          {kind === "drive" ? (
            <DriveMark />
          ) : kind === "proton" ? (
            <ProtonMark />
          ) : kind === "onedrive" ? (
            <IconCloud />
          ) : (
            <IconLink />
          )}
        </span>
      ) : (
        <span className="relative flex size-full flex-col rounded-kx-md border border-kx-border bg-kx-surface-raised p-1.5">
          <span className="absolute right-0 top-0 size-2 border-l border-b border-kx-border bg-kx-surface" />
          <span className="mt-2 flex flex-1 flex-col gap-0.5 px-0.5">
            <span className="h-0.5 w-full rounded bg-kx-border" />
            <span className="h-0.5 w-4/5 rounded bg-kx-border" />
            <span className="h-0.5 w-3/5 rounded bg-kx-border" />
          </span>
          <span className="absolute bottom-1 left-1 rounded bg-[var(--color-brand-primary)] px-1 text-[8px] font-bold text-white">
            {GLYPH_LABELS[kind] || "FILE"}
          </span>
        </span>
      )}
    </span>
  );
}