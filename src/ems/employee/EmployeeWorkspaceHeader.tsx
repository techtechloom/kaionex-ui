import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export interface EmployeeWorkspaceStats {
  total: number;
  active: number;
  suspended: number;
  offboarded: number;
}

export interface EmployeeWorkspaceHeaderProps {
  stats: EmployeeWorkspaceStats;
  loading?: boolean;
  unavailable?: boolean;
  usersActive?: boolean;
  rolesActive?: boolean;
  onUsers?: () => void;
  onRoles?: () => void;
  onAdd?: () => void;
  onCreateRole?: () => void;
  className?: string;
}

export function EmployeeWorkspaceHeader({
  stats,
  loading = false,
  unavailable = false,
  usersActive = false,
  rolesActive = false,
  onUsers,
  onRoles,
  onAdd,
  onCreateRole,
  className,
}: EmployeeWorkspaceHeaderProps) {
  const showDash = loading || unavailable;
  const fmt = (n: number) => (showDash ? "—" : n.toLocaleString());

  return (
    <header className={cn("@container py-2", className)}>
      <div className="flex flex-col gap-2 @[47rem]:flex-row @[47rem]:items-center @[47rem]:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-kx-text">Employees</h1>
          <p className="mt-1 text-sm text-kx-text-muted">
            Create accounts, assign roles and control access.
          </p>
          <dl
            aria-label="Employee statistics"
            aria-busy={loading}
            className="sr-only"
          >
            <div>Total: {fmt(stats.total)}</div>
            <div>Active: {fmt(stats.active)}</div>
            <div>Suspended: {fmt(stats.suspended)}</div>
            <div>Past: {fmt(stats.offboarded)}</div>
          </dl>
        </div>
        <div
          className="flex shrink-0 flex-wrap items-center gap-2"
          role="group"
          aria-label="Employee management"
        >
          <Button
            variant={usersActive ? "primary" : "secondary"}
            size="sm"
            onClick={onUsers}
            aria-pressed={usersActive}
          >
            Users
          </Button>
          <Button
            variant={rolesActive ? "primary" : "secondary"}
            size="sm"
            onClick={onRoles}
            aria-pressed={rolesActive}
          >
            Roles
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={rolesActive ? onCreateRole : onAdd}
          >
            {rolesActive ? "+ Create Role" : "+ Add Employee"}
          </Button>
        </div>
      </div>
    </header>
  );
}