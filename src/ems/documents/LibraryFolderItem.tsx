import { Button } from "../../components/Button";
import { IconPencil, IconTrash } from "../icons";
import { FileGlyph } from "./FileGlyph";

export interface LibraryFolderItemProps {
  name: string;
  meta?: string;
  variant?: "grid" | "list";
  onOpen?: () => void;
  onRename?: () => void;
  onDelete?: () => void;
}

function FolderActions({
  onOpen,
  onRename,
  onDelete,
}: Pick<LibraryFolderItemProps, "onOpen" | "onRename" | "onDelete">) {
  return (
    <div className="flex items-center gap-1">
      {onOpen ? (
        <Button type="button" variant="link" size="sm" onClick={onOpen}>
          Open
        </Button>
      ) : null}
      {onRename ? (
        <Button type="button" variant="icon" size="sm" aria-label="Rename folder" onClick={onRename}>
          <IconPencil className="size-3.5" />
        </Button>
      ) : null}
      {onDelete ? (
        <Button
          type="button"
          variant="icon"
          size="sm"
          aria-label="Delete folder"
          className="text-kx-error hover:text-kx-error"
          onClick={onDelete}
        >
          <IconTrash className="size-3.5" />
        </Button>
      ) : null}
    </div>
  );
}

export function LibraryFolderGridCard({
  name,
  meta,
  onOpen,
  onRename,
  onDelete,
}: Omit<LibraryFolderItemProps, "variant">) {
  return (
    <article className="group relative rounded-kx-xl border border-kx-border bg-kx-surface-raised p-3 shadow-kx-sm transition hover:border-[var(--color-brand-primary)]/40">
      <button
        type="button"
        className="flex w-full flex-col items-start gap-2 text-left"
        onClick={onOpen}
      >
        <FileGlyph kind="folder" />
        <span className="line-clamp-2 text-sm font-semibold text-kx-text">{name}</span>
        {meta ? <span className="text-xs text-kx-text-muted">{meta}</span> : null}
      </button>
      {onRename || onDelete ? (
        <div
          className="absolute right-2 top-2 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          <FolderActions onOpen={onOpen} onRename={onRename} onDelete={onDelete} />
        </div>
      ) : null}
    </article>
  );
}

export function LibraryFolderListRow({
  name,
  meta,
  onOpen,
  onRename,
  onDelete,
}: Omit<LibraryFolderItemProps, "variant">) {
  return (
    <tr
      className="cursor-pointer border-b border-kx-border hover:bg-kx-surface"
      onClick={onOpen}
    >
      <td className="px-3 py-2">
        <div className="flex items-center gap-2">
          <FileGlyph kind="folder" size="sm" />
          <span className="text-sm font-medium text-kx-text">{name}</span>
        </div>
      </td>
      <td className="px-3 py-2 text-xs text-kx-text-muted">Folder</td>
      <td className="px-3 py-2 text-xs text-kx-text-muted">—</td>
      <td className="px-3 py-2 text-xs text-kx-text-muted">{meta}</td>
      <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
        <FolderActions onOpen={onOpen} onRename={onRename} onDelete={onDelete} />
      </td>
    </tr>
  );
}

export function LibraryFolderItem({ variant = "grid", ...props }: LibraryFolderItemProps) {
  if (variant === "list") return <LibraryFolderListRow {...props} />;
  return <LibraryFolderGridCard {...props} />;
}