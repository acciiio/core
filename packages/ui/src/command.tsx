"use client";

import { SearchIcon } from "lucide-react";

import { Combobox, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "./combobox.js";
import { InputGroupAddon } from "./input-group.js";
import { Kbd } from "./kbd.js";
import { useComboboxItems, VirtualAutocompleteList } from "./virtual-autocomplete-list.js";

export interface CommandItem {
  value: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
}

interface CommandProps {
  items: CommandItem[];
  onSelect: (value: string) => void;
  placeholder?: string;
  emptyText?: string;
}

const renderCommand = (item: CommandItem) =>
  item.shortcut ? (
    <>
      {item.label}
      <Kbd className="ml-auto">{item.shortcut}</Kbd>
    </>
  ) : (
    item.label
  );

export const Command = ({
  items,
  onSelect,
  placeholder = "Search commands",
  emptyText = "No matches",
}: CommandProps) => {
  const { listProps, virtualizerRef } = useComboboxItems<CommandItem>(items);
  return (
    <Combobox<CommandItem>
      {...listProps}
      inline
      open
      autoHighlight
      value={null}
      onValueChange={(item) => {
        if (item) onSelect(item.value);
      }}
    >
      <div
        data-slot="command"
        className="overflow-hidden rounded-xl border bg-popover text-sm text-popover-foreground shadow-sm focus-within:ring-2 focus-within:ring-ring/50"
      >
        <ComboboxInput
          showTrigger={false}
          aria-label={placeholder}
          placeholder={placeholder}
          className="h-10 rounded-none border-0 border-b shadow-none"
        >
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        {virtualizerRef ? (
          <VirtualAutocompleteList
            ref={virtualizerRef}
            showIndicator={false}
            renderOption={renderCommand}
            className="max-h-60"
          />
        ) : (
          <ComboboxList className="max-h-60">
            {(item: CommandItem) => (
              <ComboboxItem
                showIndicator={false}
                key={item.value}
                value={item}
                disabled={item.disabled}
              >
                {renderCommand(item)}
              </ComboboxItem>
            )}
          </ComboboxList>
        )}
      </div>
    </Combobox>
  );
};
