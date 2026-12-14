"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { SearchIcon, XIcon } from "lucide-react";

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group.js";

type SearchInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  clearLabel?: string;
};

export const SearchInput = ({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  clearLabel = "Clear search",
  className,
  onKeyDown,
  ...props
}: SearchInputProps) => {
  const [text, setText] = useControllableValue(value, defaultValue, onChange);
  return (
    <InputGroup className={className} data-disabled={props.disabled}>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        className="[&::-webkit-search-cancel-button]:hidden"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.nativeEvent.isComposing || e.key !== "Enter" || !onSearch)
            return;
          e.preventDefault();
          onSearch(text);
        }}
        {...props}
      />
      {text && !props.readOnly && !props.disabled && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label={clearLabel}
            size="icon-xs"
            onClick={(e) => {
              setText("");
              e.currentTarget.closest('[data-slot="input-group"]')?.querySelector("input")?.focus();
            }}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};
