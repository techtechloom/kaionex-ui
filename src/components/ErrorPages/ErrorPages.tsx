import type { ReactNode } from "react";
import { Button } from "../Button";
import { cn } from "../../utils/cn";

export interface ErrorPageProps {
  code: "403" | "404" | "500";
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const defaults = {
  "403": {
    title: "Access denied",
    description:
      "You do not have permission to view this resource. Contact your KAIONEX administrator if you believe this is a mistake.",
  },
  "404": {
    title: "Page not found",
    description:
      "The page you requested does not exist or may have moved. Check the URL or return to your workspace home.",
  },
  "500": {
    title: "Something went wrong",
    description:
      "An unexpected error occurred on our side. Try again shortly, or contact Techloom.ai support if it persists.",
  },
} as const;

export function ErrorPage({
  code,
  title,
  description,
  action,
  className,
}: ErrorPageProps) {
  const copy = defaults[code];
  return (
    <div
      className={cn(
        "flex min-h-[50vh] flex-col items-center justify-center px-6 py-16 text-center",
        className,
      )}
    >
      <p className="font-mono text-sm font-semibold tracking-[0.2em] text-[var(--color-brand-primary)]">
        {code}
      </p>
      <h1 className="mt-3 text-2xl font-semibold text-kx-text">
        {title ?? copy.title}
      </h1>
      <p className="mt-2 max-w-md text-sm text-kx-text-muted">
        {description ?? copy.description}
      </p>
      <div className="mt-6">
        {action ?? (
          <Button variant="primary" onClick={() => window.history.back()}>
            Go back
          </Button>
        )}
      </div>
    </div>
  );
}

export function ForbiddenPage(props: Omit<ErrorPageProps, "code">) {
  return <ErrorPage code="403" {...props} />;
}

export function NotFoundPage(props: Omit<ErrorPageProps, "code">) {
  return <ErrorPage code="404" {...props} />;
}

export function ServerErrorPage(props: Omit<ErrorPageProps, "code">) {
  return <ErrorPage code="500" {...props} />;
}
