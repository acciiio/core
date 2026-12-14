import { defaultRangeExtractor, type Range } from "@tanstack/react-virtual";

export const VIRTUAL_LIST_THRESHOLD = 200;

/** Keep the active item mounted while the user scrolls away from it. */
export const rangeWithActive = (range: Range, index: number) => {
  const indices = defaultRangeExtractor(range);
  if (index >= 0 && index < range.count) {
    if (index < indices[0]) indices.unshift(index);
    else if (index > indices[indices.length - 1]) indices.push(index);
  }
  return indices;
};
