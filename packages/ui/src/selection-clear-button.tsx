"use client";

import { XIcon } from "lucide-react";

import { Button } from "./button.js";

// While a value can be cleared, hovering or focusing the field (or any touch device) swaps the
// chevron for the clear button.
export const CHEVRON_SWAP_CLASSES =
  "group-data-clearable/selection:pointer-coarse:[&>svg]:invisible group-data-clearable/selection:group-hover/selection:[&>svg]:invisible group-data-clearable/selection:group-focus-within/selection:[&>svg]:invisible";

interface SelectionClearButtonProps {
  onClick: () => void;
}

// A sibling over the chevron, not inside the trigger: a button cannot contain a button.
export const SelectionClearButton = ({ onClick }: SelectionClearButtonProps) => {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      tabIndex={-1}
      aria-label="Clear selection"
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className="absolute top-1/2 right-1 hidden -translate-y-1/2 text-muted-foreground group-focus-within/selection:flex group-hover/selection:flex pointer-coarse:flex"
    >
      <XIcon />
    </Button>
  );
};
