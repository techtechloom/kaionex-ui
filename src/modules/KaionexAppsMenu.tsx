import { useEffect, useId, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export interface KaionexAppLink {
  id: string;
  badge: string;
  name: string;
  href?: string;
  current?: boolean;
}

export const DEFAULT_KAIONEX_APPS: KaionexAppLink[] = [
  { id: "ems", badge: "EMS", name: "KAIONEX EMS", current: true },
  { id: "pos", badge: "POS", name: "KAIONEX POS", href: "https://www.kaionex.app/" },
  { id: "fms", badge: "FMS", name: "KAIONEX FMS", href: "https://www.kaionex.app/" },
  { id: "orbit", badge: "ORB", name: "Orbit Portal", href: "https://www.kaionex.app/" },
];

function GridDotsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden
    >
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2].map((col) => (
          <circle key={`${row}-${col}`} cx={5 + col * 7} cy={5 + row * 7} r={2.15} />
        )),
      )}
    </svg>
  );
}

export interface KaionexAppsMenuProps extends HTMLAttributes<HTMLDivElement> {
  apps?: KaionexAppLink[];
  currentAppId?: string;
}

/** Suite launcher ported from EMS KaionexAppsMenu (grid trigger + product tiles). */
export function KaionexAppsMenu({
  apps = DEFAULT_KAIONEX_APPS,
  currentAppId = "ems",
  className,
  ...rest
}: KaionexAppsMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const openProduct = (app: KaionexAppLink) => {
    if (app.id === currentAppId || app.current) {
      setOpen(false);
      return;
    }
    if (app.href) window.open(app.href, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)} {...rest}>
      <button
        type="button"
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-kx-md border border-kx-border",
          "bg-kx-surface-raised text-kx-text-muted shadow-kx-sm transition-colors",
          "hover:border-[var(--color-brand-primary)]/40 hover:text-[var(--color-brand-primary)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring",
          open && "border-[var(--color-brand-primary)] text-[var(--color-brand-primary)]",
        )}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label="KAIONEX products"
        title="KAIONEX products"
        onClick={() => setOpen((v) => !v)}
      >
        <GridDotsIcon />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="KAIONEX products"
          className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-kx-xl border border-kx-border bg-kx-surface-raised p-2 shadow-kx-lg"
        >
          <p className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-kx-text-muted">
            KAIONEX products
          </p>
          <ul className="space-y-1">
            {apps.map((app) => {
              const isCurrent = app.current || app.id === currentAppId;
              return (
                <li key={app.id}>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => openProduct(app)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-kx-md px-2 py-2 text-left text-sm transition-colors",
                      isCurrent
                        ? "bg-kx-accent-muted text-kx-text"
                        : "text-kx-text hover:bg-kx-surface",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-kx-md text-[10px] font-bold",
                        isCurrent
                          ? "bg-[var(--color-brand-primary)] text-white"
                          : "bg-kx-surface text-kx-text-muted",
                      )}
                    >
                      {app.badge}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {app.name}
                    </span>
                    {isCurrent ? (
                      <span className="text-[10px] font-semibold uppercase text-[var(--color-brand-primary)]">
                        Current
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
