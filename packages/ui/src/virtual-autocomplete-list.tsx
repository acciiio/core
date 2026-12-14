"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { defaultRangeExtractor, useVirtualizer } from "@tanstack/react-virtual";
import { type ReactNode, type Ref, useCallback, useImperativeHandle, useRef } from "react";

import type { AutocompleteOption } from "./autocomplete.js";
import { ComboboxItem, ComboboxList } from "./combobox.js";

export interface VirtualListHandle {
  highlight: (index: number, shouldScroll: boolean) => void;
  resetScroll: () => void;
}

interface VirtualAutocompleteListProps<T> {
  ref: Ref<VirtualListHandle>;
  renderOption?: (option: T) => ReactNode;
}

export const VirtualAutocompleteList = <T extends AutocompleteOption>({
  ref,
  renderOption,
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
    // Keep aria-activedescendant and Enter working after scrolling away from a highlight.
    rangeExtractor: (range) => {
      const indices = defaultRangeExtractor(range);
      const active = highlightedIndex.current;
      if (active >= 0 && active < range.count) {
        if (active < indices[0]) indices.unshift(active);
        else if (active > indices[indices.length - 1]) indices.push(active);
      }
      return indices;
    },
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
    <ComboboxList ref={listRef}>
      <div className="relative" style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map(({ index, key, start }) => {
          const option = items[index];
          return (
            <ComboboxItem
              key={key}
              ref={virtualizer.measureElement}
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
