import type { MouseEvent } from "react";
import { Button } from "../../components/Button";
import { PageLoader } from "../../components/Spinner";
import { IconFileText } from "../icons";
import { cn } from "../../utils/cn";

export interface FilePreviewProps {
  previewUrl?: string;
  name?: string;
  mime?: string;
  loading?: boolean;
  error?: string;
  embed?: boolean;
  onOpen?: () => void;
  className?: string;
}

function isPdfName(name = "", mime = "", url = ""): boolean {
  const blob = `${mime} ${name} ${url}`.toLowerCase();
  return blob.includes("pdf") || /\.pdf(\?|$)/i.test(url) || /\.pdf$/i.test(name);
}

function isImageName(name = "", mime = "", url = ""): boolean {
  const blob = `${mime} ${name} ${url}`.toLowerCase();
  return /image\//.test(blob) || /\.(png|jpe?g|gif|webp|bmp|svg)(\?|$)/i.test(`${url}${name}`);
}

/** Presentational file preview shell — parent supplies `previewUrl` (no API fetching). */
export function FilePreview({
  previewUrl = "",
  name = "",
  mime = "",
  loading = false,
  error = "",
  embed = true,
  onOpen,
  className = "",
}: FilePreviewProps) {
  const label = name || "Attached file";
  const pdf = isPdfName(name, mime, previewUrl);
  const image = isImageName(name, mime, previewUrl);

  function handleOpen(e: MouseEvent) {
    e.preventDefault();
    if (onOpen) {
      onOpen();
      return;
    }
    if (previewUrl) {
      window.open(previewUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleOpen}
        disabled={!previewUrl && loading}
        className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-kx-accent-muted px-3 py-1 text-xs font-bold text-[var(--color-brand-primary)] ring-1 ring-inset ring-[var(--color-brand-primary)]/40 transition hover:bg-kx-accent-muted/80 disabled:opacity-60"
      >
        <IconFileText className="size-3.5 shrink-0" />
        <span className="truncate">{label}</span>
      </button>
      {loading && embed ? <PageLoader className="mt-3" /> : null}
      {error && embed ? <p className="mt-2 text-xs text-kx-error">{error}</p> : null}
      {embed && previewUrl && pdf ? (
        <object
          data={previewUrl}
          type="application/pdf"
          title={label}
          className="mt-3 h-[32rem] w-full rounded-kx-lg border border-kx-border bg-white"
        >
          <iframe title={label} src={previewUrl} className="h-full w-full rounded-kx-lg bg-white" />
        </object>
      ) : null}
      {embed && previewUrl && image ? (
        <Button type="button" variant="ghost" className="mt-3 block h-auto w-full p-0" onClick={handleOpen}>
          <img
            src={previewUrl}
            alt={label}
            className={cn(
              "max-h-80 w-full rounded-kx-lg border border-kx-border object-contain",
              "bg-kx-surface",
            )}
          />
        </Button>
      ) : null}
    </div>
  );
}