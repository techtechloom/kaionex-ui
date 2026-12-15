import { useRef, useState, type ChangeEvent, type HTMLAttributes } from "react";
import { Button } from "../components/Button";
import { cn } from "../utils/cn";

export interface FileUploadProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  accept?: string;
  multiple?: boolean;
  maxSizeMb?: number;
  onFiles?: (files: File[]) => void;
  label?: string;
  hint?: string;
}

export function FileUpload({
  accept,
  multiple,
  maxSizeMb = 10,
  onFiles,
  label = "Upload files",
  hint = "Drag & drop or browse. PDF, images, or spreadsheets.",
  className,
  ...rest
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const applyFiles = (list: FileList | null) => {
    if (!list?.length) return;
    const next = Array.from(list);
    const tooLarge = next.find((f) => f.size > maxSizeMb * 1024 * 1024);
    if (tooLarge) {
      setError(`“${tooLarge.name}” exceeds ${maxSizeMb}MB`);
      return;
    }
    setError(null);
    setFiles(next);
    onFiles?.(next);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    applyFiles(event.target.files);
  };

  return (
    <div className={cn("space-y-3", className)} {...rest}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          applyFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center rounded-kx-xl border border-dashed px-6 py-10 text-center transition-colors",
          dragging
            ? "border-[var(--color-brand-primary)] bg-kx-accent-muted"
            : "border-kx-border bg-kx-surface",
        )}
      >
        <p className="text-sm font-medium text-kx-text">{label}</p>
        <p className="mt-1 text-xs text-kx-text-muted">{hint}</p>
        <Button
          variant="secondary"
          size="sm"
          className="mt-4"
          onClick={() => inputRef.current?.click()}
        >
          Browse files
        </Button>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          onChange={onChange}
        />
      </div>
      {error ? <p className="text-xs text-kx-error">{error}</p> : null}
      {files.length > 0 ? (
        <ul className="space-y-1 text-sm text-kx-text-muted">
          {files.map((file) => (
            <li key={`${file.name}-${file.size}`}>
              {file.name}{" "}
              <span className="text-kx-text-subtle">
                ({Math.round(file.size / 1024)} KB)
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
