import React, { type ErrorInfo, type ReactNode } from "react";
import { Button } from "../../../components/Button";
import { cn } from "../../../utils/cn";

export interface ErrorBoundaryProps {
  children?: ReactNode;
  onClearSession?: () => void;
  homeHref?: string;
  className?: string;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("App render error:", error, info);
  }

  render() {
    if (this.state.error) {
      const { onClearSession, homeHref = "/", className } = this.props;
      return (
        <div
          className={cn(
            "flex min-h-dvh flex-col items-center justify-center gap-4 bg-kx-surface px-6 text-center",
            className,
          )}
        >
          <h1 className="text-xl font-bold text-kx-text">Something went wrong</h1>
          <p className="max-w-md text-sm text-kx-text-muted">
            The page could not load. Try clearing site data for this app, then
            sign in again.
          </p>
          <p className="max-w-lg break-all font-mono text-xs text-kx-error">
            {this.state.error.message || String(this.state.error)}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              variant="primary"
              size="sm"
              type="button"
              onClick={() => {
                onClearSession?.();
                if (typeof window !== "undefined") {
                  window.location.href = "/login";
                }
              }}
            >
              Clear session & sign in
            </Button>
            <a
              href={homeHref}
              className="inline-flex items-center rounded-kx-lg border border-kx-border px-4 py-2 text-sm font-semibold text-kx-text hover:bg-kx-surface-raised"
            >
              Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}