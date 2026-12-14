"use client";

import { Combobox } from "@base-ui/react/combobox";
import { SearchIcon } from "lucide-react";

import { Kbd } from "./kbd.js";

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

export const Command = ({
  items,
  onSelect,
  placeholder = "Search commands",
  emptyText = "No matches",
}: CommandProps) => (
  <Combobox.Root<CommandItem>
    items={items}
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
      <div className="flex items-center gap-2 border-b px-3">
        <SearchIcon className="size-4" />
        <Combobox.Input
          className="h-10 min-w-0 flex-1 bg-transparent outline-none"
          placeholder={placeholder}
          aria-label={placeholder}
        />
      </div>
      <Combobox.Empty className="text-center text-muted-foreground not-empty:p-4">
        {emptyText}
      </Combobox.Empty>
      <Combobox.List className="max-h-60 overflow-y-auto p-1">
        {(item: CommandItem) => (
          <Combobox.Item
            key={item.value}
            value={item}
            disabled={item.disabled}
            className="flex cursor-default items-center justify-between rounded-md px-3 py-2 data-highlighted:bg-accent data-disabled:opacity-50"
          >
            {item.label}
            {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
          </Combobox.Item>
        )}
      </Combobox.List>
    </div>
  </Combobox.Root>
);
