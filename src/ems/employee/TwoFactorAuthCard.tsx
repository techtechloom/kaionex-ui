import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { AlertBanner } from "../../components/AlertBanner";
import { cn } from "../../utils/cn";

export interface TrustedDeviceRow {
  id: string;
  label: string;
  lastUsedLabel: string;
}

export interface TwoFactorAuthCardProps {
  enabled: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  roleRequires2fa?: boolean;
  deliveryEmail?: string;
  secondaryEmail?: string;
  onSecondaryEmailChange?: (value: string) => void;
  devices?: TrustedDeviceRow[];
  loading?: boolean;
  saving?: boolean;
  error?: string;
  success?: string;
  onSave?: () => void;
  onRevokeDevice?: (deviceId: string) => void;
  onRevokeAllDevices?: () => void;
  className?: string;
}

export function TwoFactorAuthCard({
  enabled,
  onEnabledChange,
  roleRequires2fa = false,
  deliveryEmail,
  secondaryEmail = "",
  onSecondaryEmailChange,
  devices = [],
  loading,
  saving,
  error,
  success,
  onSave,
  onRevokeDevice,
  onRevokeAllDevices,
  className,
}: TwoFactorAuthCardProps) {
  return (
    <Card
      className={cn(className)}
      title="Two-factor authentication"
      description="Email OTP and trusted devices for sign-in."
      actions={
        <Button
          variant="primary"
          size="sm"
          loading={saving}
          disabled={loading}
          onClick={onSave}
        >
          Save
        </Button>
      }
    >
      <div className="space-y-4">
        {error ? <AlertBanner tone="error" title={error} /> : null}
        {success ? <AlertBanner tone="success" title={success} /> : null}
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={enabled}
            disabled={loading || roleRequires2fa}
            onChange={(e) => onEnabledChange?.(e.target.checked)}
            className="size-4 rounded border-kx-border"
          />
          <span className="text-sm text-kx-text">
            Require OTP at sign-in
            {roleRequires2fa ? (
              <span className="ml-1 text-xs text-kx-text-muted">
                (required by role)
              </span>
            ) : null}
          </span>
        </label>
        {deliveryEmail ? (
          <p className="text-xs text-kx-text-muted">
            Codes sent to <strong className="text-kx-text">{deliveryEmail}</strong>
          </p>
        ) : null}
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-kx-text-muted">
            Backup email
          </span>
          <input
            type="email"
            autoComplete="email"
            value={secondaryEmail}
            disabled={loading}
            onChange={(e) => onSecondaryEmailChange?.(e.target.value)}
            placeholder="optional@company.com"
            className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-canvas px-3 text-sm"
          />
        </label>
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-kx-text">Trusted devices</h4>
          {devices.length === 0 ? (
            <p className="text-xs text-kx-text-muted">No trusted devices.</p>
          ) : (
            <ul className="divide-y divide-kx-border rounded-kx-md border border-kx-border">
              {devices.map((d) => (
                <li
                  key={d.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-sm"
                >
                  <div>
                    <p className="font-medium text-kx-text">{d.label}</p>
                    <p className="text-xs text-kx-text-muted">
                      {d.lastUsedLabel}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRevokeDevice?.(d.id)}
                  >
                    Revoke
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {devices.length > 0 ? (
            <Button variant="danger" size="sm" onClick={onRevokeAllDevices}>
              Revoke all devices
            </Button>
          ) : null}
        </div>
      </div>
    </Card>
  );
}