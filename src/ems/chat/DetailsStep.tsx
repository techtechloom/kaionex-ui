import type { ReactNode, Ref } from "react";
import { Button } from "../../components/Button";
import { TextArea, TextInput } from "../../components/FormInputs";
import type { ChatKind } from "./types";

export interface DetailsStepProps {
  kind?: ChatKind | string;
  name?: string;
  onName?: (value: string) => void;
  description?: string;
  onDescription?: (value: string) => void;
  icon?: string;
  onChangeIcon?: () => void;
  iconPicker?: ReactNode;
  iconPickerOpen?: boolean;
  advancedSettings?: ReactNode;
  nameInputRef?: Ref<HTMLInputElement>;
  maxNameLength?: number;
}

function kindLabel(kind?: string) {
  if (kind === "channel") return "Channel";
  if (kind === "community") return "Community";
  return "Group";
}

function namePlaceholder(kind?: string) {
  if (kind === "channel") return "e.g. Company updates";
  if (kind === "community") return "e.g. Engineering";
  return "e.g. Sprint planning";
}

export function DetailsStep({
  kind = "group",
  name = "",
  onName,
  description = "",
  onDescription,
  icon = "👥",
  onChangeIcon,
  iconPicker,
  iconPickerOpen = false,
  advancedSettings,
  nameInputRef,
  maxNameLength = 60,
}: DetailsStepProps) {
  const label = kindLabel(kind);

  return (
    <div className="space-y-4">
      <p className="text-sm text-kx-text-muted">{label} details</p>

      <div className="relative flex items-center gap-3">
        <div
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-kx-accent-muted to-kx-surface text-3xl ring-2 ring-[var(--color-brand-primary)]/30"
          aria-hidden
        >
          {icon || "👥"}
        </div>
        {onChangeIcon ? (
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={onChangeIcon}
            aria-expanded={iconPickerOpen}
            aria-haspopup="dialog"
          >
            Change
          </Button>
        ) : null}
        {iconPicker}
      </div>

      <div>
        <div className="flex items-end justify-between gap-2">
          <label htmlFor="create-group-name" className="text-xs font-semibold text-kx-text">
            {label} name
          </label>
          <span className="text-[11px] tabular-nums text-kx-text-subtle">
            {name.length}/{maxNameLength}
          </span>
        </div>
        <TextInput
          ref={nameInputRef}
          id="create-group-name"
          className="!mt-1.5"
          maxLength={maxNameLength}
          value={name}
          onChange={(e) => onName?.(e.target.value.slice(0, maxNameLength))}
          placeholder={namePlaceholder(kind)}
          required
          autoFocus
        />
      </div>

      <TextArea
        id="create-group-desc"
        label={
          <>
            Description <span className="font-normal text-kx-text-subtle">(optional)</span>
          </>
        }
        rows={2}
        value={description}
        onChange={(e) => onDescription?.(e.target.value)}
        placeholder="Optional description"
        className="resize-none"
      />

      {advancedSettings}
    </div>
  );
}