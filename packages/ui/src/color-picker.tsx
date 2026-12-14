"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { useState } from "react";

import { Input } from "./input.js";

interface ColorPickerProps {
  label: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export const ColorPicker = ({
  label,
  name,
  value,
  defaultValue = "#2563eb",
  disabled,
  onChange,
}: ColorPickerProps) => {
  const [color, setColor] = useControllableValue(value, defaultValue, onChange);
  const [draft, setDraft] = useState<string>();
  return (
    <div data-slot="color-picker" className="flex items-center gap-2">
      <input
        type="color"
        aria-label={label}
        className="size-9 shrink-0 cursor-pointer rounded-md border bg-background p-1"
        name={name}
        disabled={disabled}
        value={color}
        onChange={(e) => {
          setDraft(undefined);
          setColor(e.target.value);
        }}
      />
      <Input
        aria-label={`${label} hex`}
        spellCheck={false}
        maxLength={7}
        value={draft ?? color}
        aria-invalid={draft !== undefined}
        disabled={disabled}
        onBlur={() => setDraft(undefined)}
        onChange={(e) => {
          const text = e.target.value;
          if (/^#?[a-f\d]{6}$/i.test(text)) {
            setDraft(undefined);
            setColor(`#${text.slice(-6).toLowerCase()}`);
          } else setDraft(text);
        }}
      />
    </div>
  );
};
