import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export interface DeviceNotificationChannel {
  id: string;
  label: string;
  description?: string;
  enabled: boolean;
}

export interface DeviceNotificationSettingsProps {
  channels: DeviceNotificationChannel[];
  onToggle?: (channelId: string, enabled: boolean) => void;
  onSave?: () => void;
  saving?: boolean;
  className?: string;
}

export function DeviceNotificationSettings({
  channels,
  onToggle,
  onSave,
  saving,
  className,
}: DeviceNotificationSettingsProps) {
  return (
    <Card
      className={cn(className)}
      title="Device notifications"
      description="Choose which alerts reach this browser or agent."
      actions={
        <Button variant="primary" size="sm" loading={saving} onClick={onSave}>
          Save preferences
        </Button>
      }
    >
      <ul className="space-y-3">
        {channels.map((ch) => (
          <li
            key={ch.id}
            className="flex items-start justify-between gap-3 rounded-kx-md border border-kx-border px-3 py-2"
          >
            <div>
              <p className="text-sm font-medium text-kx-text">{ch.label}</p>
              {ch.description ? (
                <p className="text-xs text-kx-text-muted">{ch.description}</p>
              ) : null}
            </div>
            <input
              type="checkbox"
              checked={ch.enabled}
              onChange={(e) => onToggle?.(ch.id, e.target.checked)}
              className="mt-1 size-4 rounded border-kx-border"
              aria-label={ch.label}
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}