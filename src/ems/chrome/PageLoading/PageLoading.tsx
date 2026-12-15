import { useEffect } from "react";

const pending = new Set<symbol>();
export const PAGE_LOADING_EVENT = "ems-page-loading";

export function hasPageLoading() {
  return pending.size > 0;
}

export interface PageLoadingProps {
  label?: string;
}

/** Announces in-flight page fetches for route progress coordination. */
export function PageLoading({ label = "Loading…" }: PageLoadingProps) {
  useEffect(() => {
    const token = Symbol("page-loading");
    pending.add(token);
    window.dispatchEvent(new Event(PAGE_LOADING_EVENT));
    return () => {
      pending.delete(token);
      window.dispatchEvent(new Event(PAGE_LOADING_EVENT));
    };
  }, []);

  return (
    <span className="sr-only" role="status">
      {label}
    </span>
  );
}