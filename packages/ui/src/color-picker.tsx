"use client";

import { useState } from "react";

import { Input } from "./input.js";
import { useInputValue } from "./use-input-reset.js";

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
  const [draft, setDraft] = useState<string>();
  const [color, setColor, input] = useInputValue(value, defaultValue, onChange, {
    onReset: () => setDraft(undefined),
  });
  return (
    <div data-slot="color-picker" className="flex items-center gap-2">
      <Input
        ref={input}
        type="color"
        aria-label={label}
        className="size-9 shrink-0 cursor-pointer bg-background p-1"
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
