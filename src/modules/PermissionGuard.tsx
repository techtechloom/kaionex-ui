import type { ReactNode } from "react";
import { ForbiddenPage } from "../components/ErrorPages";

export interface PermissionGuardProps {
  allowed: boolean;
  children: ReactNode;
  fallback?: ReactNode;
}

export function PermissionGuard({
  allowed,
  children,
  fallback,
}: PermissionGuardProps) {
  if (allowed) return <>{children}</>;
  return <>{fallback ?? <ForbiddenPage />}</>;
}
