"use client";

import { isOptionGroups, type OptionGroup } from "@acciiio/utils/option-groups";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { useVirtualizer } from "@tanstack/react-virtual";
import { type ReactNode, type Ref, useCallback, useImperativeHandle, useMemo, useRef } from "react";

import type { AutocompleteOption } from "./autocomplete.js";
import { ComboboxItem, ComboboxList } from "./combobox.js";
import { rangeWithActive, VIRTUAL_LIST_THRESHOLD } from "./virtual-list.js";

export interface VirtualListHandle {
  highlight: (index: number, shouldScroll: boolean) => void;
  resetScroll: () => void;
}

/** Pass only the current page in options. Keep selections outside that page in selectedOptions. */
export interface RemoteSearch<T> {
  onSearch: (query: string) => void;
  selectedOptions?: T[];
  loading?: boolean;
  error?: string;
}

// Base UI recognizes groups by an `items` array; it filters inside each group and drops empty ones.
export const useComboboxItems = <T extends AutocompleteOption, G = object>(
  options: T[] | (G & OptionGroup<T>)[],
  remote?: RemoteSearch<T>,
) => {
  const virtualizerRef = useRef<VirtualListHandle | null>(null);
  const items = useMemo(
    () =>
      isOptionGroups<T, G>(options)
        ? options.map((group) => ({ ...group, items: group.options }))
        : options,
    [options],
  );
  // Group headings and separators stay in the same accessible group as their items.
  const virtualized = options.length >= VIRTUAL_LIST_THRESHOLD && !isOptionGroups<T, G>(options);
  const handleHighlight = (
    _option: T | undefined,
    { index, reason }: ComboboxPrimitive.Root.HighlightEventDetails,
  ) => {
    virtualizerRef.current?.highlight(index, reason !== "pointer");
  };
  const handleInputChange = (query: string) => {
    virtualizerRef.current?.resetScroll();
    remote?.onSearch(query);
  };
  return {
    listProps: {
      items: remote?.loading || remote?.error ? [] : items,
      filter: remote ? null : undefined,
      isItemEqualToValue: remote ? (a: T, b: T) => a.value === b.value : undefined,
      virtualized,
      onItemHighlighted: virtualized ? handleHighlight : undefined,
      onInputValueChange: virtualized || remote ? handleInputChange : undefined,
    },
    virtualizerRef: virtualized ? virtualizerRef : undefined,
  };
};

interface VirtualAutocompleteListProps<T> {
  className?: string;
  showIndicator?: boolean;
  ref: Ref<VirtualListHandle>;
  renderOption?: (option: T) => ReactNode;
}

export const VirtualAutocompleteList = <T extends AutocompleteOption>({
  ref,
  renderOption,
  showIndicator,
  className,
}: VirtualAutocompleteListProps<T>) => {
  const items = ComboboxPrimitive.useFilteredItems<T>();
  const highlightedIndex = useRef(-1);
  const listRef = useRef<HTMLDivElement>(null);
  const getItemKey = useCallback((index: number) => items[index].value, [items]);
  const virtualizer = useVirtualizer<HTMLDivElement, HTMLDivElement>({
    count: items.length,
    getScrollElement: () => listRef.current,
    getItemKey,
    estimateSize: () => 32,
    overscan: 5,
    rangeExtractor: (range) => rangeWithActive(range, highlightedIndex.current),
  });
  useImperativeHandle(
    ref,
    () => ({
      highlight: (index, shouldScroll) => {
        highlightedIndex.current = index;
        if (shouldScroll && index >= 0) virtualizer.scrollToIndex(index, { align: "auto" });
      },
      resetScroll: () => virtualizer.scrollToOffset(0),
    }),
    [virtualizer],
  );

  return (
    <ComboboxList ref={listRef} className={className}>
      <div className="relative" style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map(({ index, key, start }) => {
          const option = items[index];
          return (
            <ComboboxItem
              key={key}
              ref={virtualizer.measureElement}
              showIndicator={showIndicator}
              index={index}
              data-index={index}
              aria-posinset={index + 1}
              aria-setsize={items.length}
              value={option}
              disabled={option.disabled}
              className="absolute top-0 left-0"
              style={{ transform: `translateY(${start}px)` }}
            >
              {renderOption ? renderOption(option) : option.label}
            </ComboboxItem>
          );
        })}
      </div>
    </ComboboxList>
  );
};
