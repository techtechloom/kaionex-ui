import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";

export type ToastTone = "success" | "warning" | "error" | "info";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
}

interface ToastContextValue {
  toasts: ToastItem[];
  push: (toast: Omit<ToastItem, "id"> & { id?: string }) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toneClass: Record<ToastTone, string> = {
  success: "border-kx-success/30 bg-kx-success-muted text-kx-success",
  warning: "border-kx-warning/30 bg-kx-warning-muted text-kx-warning",
  error: "border-kx-error/30 bg-kx-error-muted text-kx-error",
  info: "border-kx-info/30 bg-kx-info-muted text-kx-info",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (toast: Omit<ToastItem, "id"> & { id?: string }) => {
      const id = toast.id ?? `toast-${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => dismiss(id), 4000);
    },
    [dismiss],
  );

  const value = useMemo(
    () => ({ toasts, push, dismiss }),
    [toasts, push, dismiss],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-80 flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto rounded-kx-lg border px-4 py-3 shadow-kx-md",
              toneClass[toast.tone ?? "info"],
            )}
            role="status"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-kx-text">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-0.5 text-xs text-kx-text-muted">
                    {toast.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="text-kx-text-muted hover:text-kx-text"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastViewport({ items }: { items: ToastItem[] }) {
  return (
    <div className="flex w-80 flex-col gap-2">
      {items.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "rounded-kx-lg border px-4 py-3 shadow-kx-md",
            toneClass[toast.tone ?? "info"],
          )}
        >
          <p className="text-sm font-semibold text-kx-text">{toast.title}</p>
          {toast.description ? (
            <p className="mt-0.5 text-xs text-kx-text-muted">
              {toast.description}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
