import { useId, useState } from "react";
import { Button } from "../../components/Button";
import { IconRefresh, IconWand } from "../icons";
import { generatePassword } from "./passwordUtils";
import { VaultValue } from "./VaultValue";

export interface PasswordGeneratorProps {
  onUse?: (password: string) => void;
  disabled?: boolean;
  defaultLength?: number;
}

export function PasswordGenerator({
  onUse,
  disabled = false,
  defaultLength = 20,
}: PasswordGeneratorProps) {
  const [length, setLength] = useState(defaultLength);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [used, setUsed] = useState(false);
  const id = useId();

  function generate() {
    try {
      setPassword(generatePassword({ length, numbers, symbols }));
      setUsed(false);
      setError("");
    } catch {
      setError(
        "Password generation is unavailable in this browser. Try a secure HTTPS connection.",
      );
    }
  }

  function clearPreview() {
    setPassword("");
    setUsed(false);
  }

  return (
    <details className="mt-4 rounded-kx-lg border border-kx-border p-3">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-kx-text [&::-webkit-details-marker]:hidden">
        <IconWand />
        Make a strong password
      </summary>
      <div className="mt-4 grid gap-3">
        <label htmlFor={id} className="text-xs text-kx-text-muted">
          Length <strong className="text-kx-text">{length} characters</strong>
        </label>
        <input
          id={id}
          type="range"
          min={12}
          max={64}
          value={length}
          disabled={disabled}
          className="w-full accent-[var(--color-brand-primary)]"
          onChange={(e) => {
            setLength(Number(e.target.value));
            clearPreview();
          }}
        />
        <div className="flex flex-wrap gap-4 text-sm text-kx-text">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={numbers}
              disabled={disabled}
              onChange={(e) => {
                setNumbers(e.target.checked);
                clearPreview();
              }}
            />
            Numbers
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={symbols}
              disabled={disabled}
              onChange={(e) => {
                setSymbols(e.target.checked);
                clearPreview();
              }}
            />
            Symbols
          </label>
        </div>
        <Button
          type="button"
          variant="secondary"
          disabled={disabled}
          leftIcon={<IconRefresh />}
          onClick={generate}
        >
          Generate password
        </Button>
        {password ? (
          <VaultValue key={password} label="Generated password" value={password} secret />
        ) : null}
        {password && onUse ? (
          <Button
            type="button"
            disabled={disabled}
            onClick={() => {
              onUse(password);
              setUsed(true);
            }}
          >
            Use this password
          </Button>
        ) : null}
        <p className="text-xs text-kx-text-muted" role="status">
          {error ||
            (used
              ? "Password added to the form. Save to keep it."
              : "This only creates a password here. It does not change the real website password.")}
        </p>
      </div>
    </details>
  );
}