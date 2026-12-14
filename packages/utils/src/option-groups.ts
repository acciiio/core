/** Options shown under one heading in `Autocomplete` and `Select`. Extend it to add fields. */
export interface OptionGroup<T> {
  label: string;
  options: T[];
}

export const isOptionGroups = <T, G>(
  options: T[] | (G & OptionGroup<T>)[],
): options is (G & OptionGroup<T>)[] => {
  const first: unknown = options[0];
  return (
    typeof first === "object" &&
    first !== null &&
    "options" in first &&
    Array.isArray(first.options)
  );
};

/** Search in display order without copying grouped options into a second array. */
export const findOption = <T extends { value: string }, G>(
  options: T[] | (G & OptionGroup<T>)[],
  value: string,
) => {
  if (!isOptionGroups<T, G>(options)) {
    return options.find((option) => option.value === value);
  }
  for (const group of options) {
    const match = group.options.find((option) => option.value === value);
    if (match) return match;
  }
};

/** Reuse the lookup while the options are unchanged. A one-off lookup needs no index. */
export const createOptionLookup = <T extends { value: string }, G>(
  options: T[] | (G & OptionGroup<T>)[],
) => {
  let searched = false;
  let index: Map<string, T> | undefined;
  return (value: string) => {
    if (!searched) {
      searched = true;
      return findOption<T, G>(options, value);
    }
    if (!index) {
      index = new Map();
      const groups = isOptionGroups<T, G>(options) ? options : [{ options }];
      for (const group of groups) {
        for (const option of group.options) {
          // Keep the first match in display order, just like findOption.
          if (!index.has(option.value)) index.set(option.value, option);
        }
      }
    }
    return index.get(value);
  };
};
