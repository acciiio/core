"use client";

import { SearchIcon, XIcon } from "lucide-react";

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group.js";
import { useInputValue } from "./use-input-reset.js";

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
  ref,
  ...props
}: SearchInputProps) => {
  const [text, setText, input] = useInputValue(value, defaultValue, onChange, {
    ref,
    form: props.form,
  });
  return (
    <InputGroup className={className} data-disabled={props.disabled}>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        ref={input}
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
            onClick={() => {
              setText("");
              input.current?.focus();
            }}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};
