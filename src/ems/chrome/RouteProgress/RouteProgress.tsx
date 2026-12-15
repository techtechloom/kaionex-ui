import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../utils/cn";
import { hasPageLoading, PAGE_LOADING_EVENT } from "../PageLoading";

export const ROUTE_PROGRESS_EVENT = "ems-route-progress";

export type RouteProgressPhase = "idle" | "loading" | "finishing";

/** Dispatch before programmatic navigation for instant feedback. */
export function startRouteProgress() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ROUTE_PROGRESS_EVENT));
}

export interface RouteProgressBarProps {
  phase: RouteProgressPhase;
  className?: string;
}

export function RouteProgressBar({
  phase,
  className,
}: RouteProgressBarProps) {
  if (phase === "idle" || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-[200] h-0.5 overflow-hidden bg-transparent",
        className,
      )}
      role="progressbar"
      aria-busy="true"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading page"
    >
      <div
        className={cn(
          "h-full bg-[var(--color-brand-primary)] shadow-[0_0_8px_var(--color-brand-primary)] transition-[width] duration-200 ease-out",
          phase === "finishing" ? "w-full opacity-0" : "w-2/3 animate-pulse",
        )}
      />
    </div>,
    document.body,
  );
}

export interface RouteProgressProps {
  /** Change when navigation location changes (pathname + search). */
  routeKey?: string;
  className?: string;
}

/**
 * Router-agnostic top loading bar — pass `routeKey` from your router adapter.
 */
export function RouteProgress({ routeKey = "", className }: RouteProgressProps) {
  const [phase, setPhase] = useState<RouteProgressPhase>("idle");
  const firstLoad = useRef(true);
  const finishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastKey = useRef(routeKey);

  const clearTimers = useCallback(() => {
    if (finishTimer.current) clearTimeout(finishTimer.current);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    finishTimer.current = null;
    idleTimer.current = null;
  }, []);

  const begin = useCallback(() => {
    clearTimers();
    setPhase("loading");
  }, [clearTimers]);

  const complete = useCallback(() => {
    if (hasPageLoading()) return;
    clearTimers();
    setPhase((prev) => (prev === "idle" ? "idle" : "finishing"));
    finishTimer.current = setTimeout(() => setPhase("idle"), 240);
  }, [clearTimers]);

  useEffect(() => {
    const sync = () => {
      if (hasPageLoading()) begin();
      else complete();
    };
    window.addEventListener(PAGE_LOADING_EVENT, sync);
    sync();
    return () => window.removeEventListener(PAGE_LOADING_EVENT, sync);
  }, [begin, complete]);

  useEffect(() => {
    function onManualStart() {
      begin();
      idleTimer.current = setTimeout(() => complete(), 900);
    }
    window.addEventListener(ROUTE_PROGRESS_EVENT, onManualStart);
    return () => window.removeEventListener(ROUTE_PROGRESS_EVENT, onManualStart);
  }, [begin, complete]);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      lastKey.current = routeKey;
      return undefined;
    }
    if (routeKey === lastKey.current) return undefined;
    lastKey.current = routeKey;
    begin();
    idleTimer.current = setTimeout(() => complete(), 480);
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [routeKey, begin, complete]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  return <RouteProgressBar phase={phase} className={className} />;
}