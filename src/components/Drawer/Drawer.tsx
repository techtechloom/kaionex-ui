import { useEffect, type HTMLAttributes, type ReactNode } from "react";
import { Button } from "../Button";
import { cn } from "../../utils/cn";

export interface DrawerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  side?: "left" | "right";
  widthClassName?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  side = "right",
  widthClassName = "w-full max-w-md",
  className,
  ...rest
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-kx-overlay" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "absolute top-0 flex h-full flex-col border-kx-border bg-kx-surface-raised shadow-kx-lg",
          side === "right" ? "right-0 border-l" : "left-0 border-r",
          widthClassName,
          className,
        )}
        {...rest}
      >
        <div className="flex items-center justify-between border-b border-kx-border px-5 py-4">
          <h2 className="text-base font-semibold text-kx-text">{title}</h2>
          <Button variant="ghost" size="sm" aria-label="Close drawer" onClick={onClose}>
            ×
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 text-sm text-kx-text">
          {children}
        </div>
        {footer ? (
          <div className="border-t border-kx-border px-5 py-4">{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
