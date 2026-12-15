"use client";

import { createOptionLookup, type OptionGroup } from "@acciiio/utils/option-groups";
import { type KeyboardEvent, useMemo } from "react";

import { useControllableValue } from "./use-controllable-value.js";

interface SingleSelectionProps<T, G> {
  options: T[] | (G & OptionGroup<T>)[];
  value?: string;
  defaultValue: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

export const useSingleSelection = <T extends { value: string }, G>({
  options,
  value,
  defaultValue,
  onChange,
  disabled,
  onKeyDown,
}: SingleSelectionProps<T, G>) => {
  const [currentValue, handleChange] = useControllableValue(value, defaultValue, onChange);
  const lookup = useMemo(() => createOptionLookup<T, G>(options), [options]);
  const selectedOption = useMemo(
    () => (currentValue === "" ? null : (lookup(currentValue) ?? null)),
    [lookup, currentValue],
  );
  const isClearable = currentValue !== "" && !disabled;
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    if (isClearable && (event.key === "Backspace" || event.key === "Delete")) {
      event.preventDefault();
      handleChange("");
    }
  };
  return { currentValue, selectedOption, isClearable, handleChange, handleKeyDown };
};
