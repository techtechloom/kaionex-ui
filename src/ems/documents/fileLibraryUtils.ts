export interface FolderOption {
  value?: string;
  slug?: string;
  key?: string;
  label?: string;
  name?: string;
}

export function folderSlug(name: string): string {
  const s = String(name || "")
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  if (s) return s;
  const raw = String(name || "").trim().toLowerCase();
  if (!raw) return "";
  let hash = 0;
  for (let i = 0; i < raw.length; i += 1) hash = (hash << 5) - hash + raw.charCodeAt(i);
  return `folder-${Math.abs(hash).toString(36)}`;
}

export function folderNameTaken(
  name: string,
  folders: FolderOption[] = [],
  exceptSlug = "",
): boolean {
  const needle = String(name || "").trim().toLowerCase();
  const slug = folderSlug(name);
  const except = String(exceptSlug || "").trim().toLowerCase();
  if (!needle) return false;
  return folders.some((f) => {
    const existingSlug = String(f.value || f.slug || f.key || "")
      .trim()
      .toLowerCase();
    if (except && existingSlug === except) return false;
    const existingName = String(f.label || f.name || "").trim().toLowerCase();
    return existingName === needle || existingSlug === slug || existingSlug === needle;
  });
}

export function formatBytes(n: number): string {
  const size = Number(n) || 0;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatShortDate(value?: string | Date | null): string {
  if (!value) return "-";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export type FileGlyphKind =
  | "pdf"
  | "doc"
  | "sheet"
  | "ppt"
  | "image"
  | "file"
  | "note"
  | "folder"
  | "link"
  | "drive"
  | "proton"
  | "dropbox"
  | "onedrive";

const GLYPH_LABELS: Record<string, string> = {
  pdf: "PDF",
  doc: "DOC",
  sheet: "XLS",
  ppt: "PPT",
  image: "IMG",
  file: "FILE",
  note: "NOTE",
};

export function fileKind(name = "", mime = ""): FileGlyphKind {
  const blob = `${name} ${mime}`.toLowerCase();
  if (/pdf/.test(blob)) return "pdf";
  if (/ppt|presentation/.test(blob)) return "ppt";
  if (/xls|sheet|csv/.test(blob)) return "sheet";
  if (/doc/.test(blob)) return "doc";
  if (/png|jpe?g|gif|webp|image/.test(blob)) return "image";
  return "file";
}

export function isLinkKind(kind: string): boolean {
  return kind === "link" || kind === "drive" || kind === "proton" || kind === "dropbox" || kind === "onedrive";
}

export { GLYPH_LABELS };