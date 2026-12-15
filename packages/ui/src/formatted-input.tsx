"use client";

import { Input } from "./input.js";
import { useInputValue } from "./use-input-reset.js";

type FormattedInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value?: string;
  defaultValue?: string;
  onChange?: (digits: string) => void;
  format: (digits: string) => string;
  maxDigits?: number;
};

const digitsOnly = (text: string) => text.replace(/\D/g, "");

/** A digit string is stored and submitted. The formatter may insert separators between digits. */
export const FormattedInput = ({
  value,
  defaultValue = "",
  onChange,
  format,
  maxDigits,
  name,
  disabled,
  ref,
  ...props
}: FormattedInputProps) => {
  const [raw, setRaw, inputRef] = useInputValue(value, defaultValue, onChange, {
    ref,
    form: props.form,
  });
  const digits = digitsOnly(raw).slice(0, maxDigits);
  return (
    <>
      <Input
        ref={inputRef}
        inputMode="numeric"
        disabled={disabled}
        value={format(digits)}
        onChange={(event) => {
          const input = event.currentTarget;
          const before = input.value.slice(0, input.selectionStart ?? 0);
          let next = digitsOnly(input.value).slice(0, maxDigits);
          let position = digitsOnly(before).slice(0, maxDigits).length;
          // A separator is inserted again by format. Delete the adjacent digit instead.
          if (next === digits && input.value.length < format(digits).length) {
            const kind = (event.nativeEvent as InputEvent).inputType;
            if (kind === "deleteContentBackward") position = Math.max(0, position - 1);
            if (kind === "deleteContentBackward" || kind === "deleteContentForward") {
              next = digits.slice(0, position) + digits.slice(position + 1);
            }
          }
          const formatted = format(next);
          let cursor = 0;
          while (position > 0 && cursor < formatted.length) {
            if (/\d/.test(formatted[cursor])) position--;
            cursor++;
          }
          if (digits !== next) setRaw(next);
          queueMicrotask(() => input.setSelectionRange(cursor, cursor));
        }}
        {...props}
      />
      {name && (
        <input type="hidden" form={props.form} name={name} value={digits} disabled={disabled} />
      )}
    </>
  );
};
