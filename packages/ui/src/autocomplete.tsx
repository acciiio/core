"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { useSingleSelection } from "@acciiio/hooks/use-single-selection";
import { createOptionLookup, isOptionGroups, type OptionGroup } from "@acciiio/utils/option-groups";
import type { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { cn } from "cn";
import { SearchIcon, XIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  Fragment,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  useContext,
  useMemo,
  useRef,
} from "react";

import { Button } from "./button.js";
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from "./combobox.js";
import { InputGroupAddon } from "./input-group.js";
import { CHEVRON_SWAP_CLASSES, SelectionClearButton } from "./selection-clear-button.js";
import { VirtualAutocompleteList, type VirtualListHandle } from "./virtual-autocomplete-list.js";

export interface AutocompleteOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** Pass only the current page in options. Keep selections outside that page in selectedOptions. */
interface RemoteSearch<T> {
  onSearch: (query: string) => void;
  selectedOptions?: T[];
  loading?: boolean;
  error?: string;
}
type AutocompleteBaseProps<T extends AutocompleteOption, G extends object> = Omit<
  ComponentProps<"button">,
  "value" | "defaultValue" | "onChange" | "children"
> & {
  /**
   * A flat list, or groups shown under headings with separators between them. Extra fields on
   * options and groups reach the render props typed when the data has a declared type.
   */
  options: T[] | (G & OptionGroup<T>)[];
  remote?: RemoteSearch<T>;
  /** Renders the inside of one list item; defaults to its `label`. Search still matches `label`. */
  renderOption?: (option: NoInfer<T>) => ReactNode;
  /** Renders the inside of a group heading; defaults to its `label`. */
  renderGroupLabel?: (group: NoInfer<G & OptionGroup<T>>) => ReactNode;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
};

type AutocompleteSingleProps<
  T extends AutocompleteOption,
  G extends object,
> = AutocompleteBaseProps<T, G> & {
  multiple?: false;
  /** The selected option's `value`; `""` means nothing is selected. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Renders the selected option in the trigger; defaults to its `label`. */
  renderValue?: (option: NoInfer<T>) => ReactNode;
  renderChip?: never;
};

type AutocompleteMultipleProps<
  T extends AutocompleteOption,
  G extends object,
> = AutocompleteBaseProps<T, G> & {
  multiple: true;
  /** The selected options' `value`s, in the order they were picked. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Renders one selected option; return an `AutocompleteChip`. */
  renderChip?: (option: NoInfer<T>) => ReactNode;
  renderValue?: never;
};

type AutocompleteProps<T extends AutocompleteOption, G extends object> =
  AutocompleteSingleProps<T, G> | AutocompleteMultipleProps<T, G>;

export const Autocomplete = <T extends AutocompleteOption, G extends object = object>(
  props: AutocompleteProps<T, G>,
) => {
  if (props.multiple) {
    const { multiple, ...rest } = props;
    return <AutocompleteMultiple<T, G> {...rest} />;
  }
  const { multiple, ...rest } = props;
  return <AutocompleteSingle<T, G> {...rest} />;
};

const AutocompleteSingle = <T extends AutocompleteOption, G extends object>({
  options,
  renderOption,
  renderGroupLabel,
  renderValue,
  value,
  defaultValue = "",
  onChange,
  name,
  disabled,
  placeholder = "Select an option",
  searchPlaceholder,
  remote,
  emptyText,
  className,
  onKeyDown,
  ...props
}: Omit<AutocompleteSingleProps<T, G>, "multiple">) => {
  const {
    currentValue,
    selectedOption: local,
    isClearable,
    handleChange,
    handleKeyDown,
  } = useSingleSelection<T, G>({
    options,
    value,
    defaultValue,
    onChange,
    disabled,
    onKeyDown,
  });
  const selectedOption =
    local ?? remote?.selectedOptions?.find((item) => item.value === currentValue) ?? null;
  const { listProps, virtualizerRef } = useComboboxItems<T, G>(options, remote);

  return (
    <Combobox
      {...listProps}
      value={selectedOption}
      onValueChange={(option) => handleChange(option?.value ?? "")}
      name={name}
      disabled={disabled}
    >
      <div
        data-slot="autocomplete"
        data-clearable={isClearable || undefined}
        className={cn("group/selection relative w-full", className)}
      >
        <ComboboxTrigger
          data-slot="autocomplete-trigger"
          className={cn(
            "flex h-9 w-full items-center justify-between gap-1.5 rounded-md border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            CHEVRON_SWAP_CLASSES,
          )}
          onKeyDown={handleKeyDown}
          {...props}
        >
          <span className="flex min-w-0 flex-1 items-center gap-2 text-left">
            {selectedOption === null ? (
              <span className="truncate text-muted-foreground">{placeholder}</span>
            ) : renderValue ? (
              renderValue(selectedOption)
            ) : (
              <span className="truncate">{selectedOption.label}</span>
            )}
          </span>
        </ComboboxTrigger>
        {isClearable && <SelectionClearButton onClick={() => handleChange("")} />}
      </div>
      <AutocompletePopup
        virtualizerRef={virtualizerRef}
        renderOption={renderOption}
        renderGroupLabel={renderGroupLabel}
        searchPlaceholder={searchPlaceholder}
        emptyText={emptyText}
        loading={remote?.loading}
        error={remote?.error}
      />
    </Combobox>
  );
};

const AutocompleteMultiple = <T extends AutocompleteOption, G extends object>({
  options,
  renderOption,
  renderGroupLabel,
  value,
  defaultValue = [],
  onChange,
  renderChip,
  name,
  disabled,
  placeholder = "Select an option",
  searchPlaceholder,
  remote,
  emptyText,
  className,
  onKeyDown,
  ...props
}: Omit<AutocompleteMultipleProps<T, G>, "multiple">) => {
  // Kept here even when uncontrolled, so chips, the clear button, and Backspace/Delete can change it.
  const [currentValue, handleChange] = useControllableValue(value, defaultValue, onChange);
  const { listProps, virtualizerRef } = useComboboxItems<T, G>(options, remote);
  const lookup = useMemo(() => createOptionLookup<T, G>(options), [options]);
  const selectedOptions = useMemo(
    () =>
      currentValue
        .map(
          (value) => lookup(value) ?? remote?.selectedOptions?.find((item) => item.value === value),
        )
        .filter((option) => option !== undefined),
    [lookup, currentValue, remote?.selectedOptions],
  );
  const isClearable = selectedOptions.length > 0 && !disabled;

  const chips = useMemo(() => {
    const handleRemove = (removed: string) => {
      handleChange(currentValue.filter((selected) => selected !== removed));
    };
    return selectedOptions.map((option) => (
      <AutocompleteChipContext
        key={option.value}
        value={{
          label: option.label,
          onRemove: disabled ? undefined : () => handleRemove(option.value),
        }}
      >
        {renderChip ? renderChip(option) : <AutocompleteChip>{option.label}</AutocompleteChip>}
      </AutocompleteChipContext>
    ));
  }, [currentValue, disabled, handleChange, renderChip, selectedOptions]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (!isClearable) {
      return;
    }
    if (event.key === "Backspace") {
      event.preventDefault();
      handleChange(currentValue.slice(0, -1));
    } else if (event.key === "Delete") {
      event.preventDefault();
      handleChange([]);
    }
  };

  return (
    <Combobox
      multiple
      {...listProps}
      value={selectedOptions}
      onValueChange={(nextOptions) => handleChange(nextOptions.map((option) => option.value))}
      name={name}
      disabled={disabled}
    >
      {/* The trigger fills the box behind the chips: chips have remove buttons, and a button
          cannot contain a button. Clicks between or on chips fall through to the trigger. */}
      <div
        data-slot="autocomplete"
        data-clearable={isClearable || undefined}
        className={cn(
          "group/selection relative flex min-h-9 w-full items-center rounded-md border border-input bg-transparent py-1 pr-8 pl-1 shadow-xs transition-[color,box-shadow] has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-disabled:cursor-not-allowed has-disabled:opacity-50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:bg-input/30 dark:hover:bg-input/50 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40",
          className,
        )}
      >
        <ComboboxTrigger
          data-slot="autocomplete-trigger"
          className={cn(
            "absolute inset-0 flex items-center justify-between gap-1.5 rounded-md pr-2 pl-2.5 text-sm outline-none disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&>svg]:ml-auto",
            CHEVRON_SWAP_CLASSES,
          )}
          onKeyDown={handleKeyDown}
          {...props}
        >
          {selectedOptions.length > 0 ? (
            <span className="sr-only">
              {selectedOptions.map((option) => option.label).join(", ")}
            </span>
          ) : (
            <span className="flex-1 truncate text-left text-muted-foreground">{placeholder}</span>
          )}
        </ComboboxTrigger>
        {selectedOptions.length > 0 && (
          <div className="pointer-events-none relative flex flex-wrap gap-1">{chips}</div>
        )}
        {isClearable && <SelectionClearButton onClick={() => handleChange([])} />}
      </div>
      <AutocompletePopup
        virtualizerRef={virtualizerRef}
        renderOption={renderOption}
        renderGroupLabel={renderGroupLabel}
        searchPlaceholder={searchPlaceholder}
        emptyText={emptyText}
        loading={remote?.loading}
        error={remote?.error}
      />
    </Combobox>
  );
};

interface AutocompleteChipContextValue {
  label: string;
  /** Missing when the field is disabled. */
  onRemove?: () => void;
}

const AutocompleteChipContext = createContext<AutocompleteChipContextValue | null>(null);

type AutocompleteChipProps = ComponentProps<"span">;

/** One selected option in a `multiple` Autocomplete. Use it in `renderChip`; removing is wired up. */
export const AutocompleteChip = ({ className, children, ...props }: AutocompleteChipProps) => {
  const chip = useContext(AutocompleteChipContext);
  if (!chip) {
    throw new Error("AutocompleteChip must be rendered by Autocomplete's renderChip.");
  }

  return (
    <span
      data-slot="autocomplete-chip"
      className={cn(
        "flex h-[calc(--spacing(5.5))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-data-[slot=autocomplete-chip-remove]:pr-0 [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
      {...props}
    >
      {children}
      {chip.onRemove && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          tabIndex={-1}
          data-slot="autocomplete-chip-remove"
          aria-label={`Remove ${chip.label}`}
          onMouseDown={(event) => event.preventDefault()}
          onClick={chip.onRemove}
          className="pointer-events-auto -ml-1 opacity-50 hover:opacity-100"
        >
          <XIcon />
        </Button>
      )}
    </span>
  );
};

const VIRTUAL_LIST_THRESHOLD = 200;

// Base UI recognizes groups by an `items` array; it filters inside each group and drops empty ones.
const useComboboxItems = <T extends AutocompleteOption, G>(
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

interface AutocompletePopupProps<T extends AutocompleteOption, G extends object> {
  loading?: boolean;
  error?: string;
  virtualizerRef?: RefObject<VirtualListHandle | null>;
  renderOption?: (option: T) => ReactNode;
  renderGroupLabel?: (group: G & OptionGroup<T>) => ReactNode;
  searchPlaceholder?: string;
  emptyText?: string;
}

const AutocompletePopup = <T extends AutocompleteOption, G extends object>({
  virtualizerRef,
  renderOption,
  renderGroupLabel,
  searchPlaceholder = "Search",
  emptyText = "No results found.",
  loading,
  error,
}: AutocompletePopupProps<T, G>) => {
  const renderItem = (option: T) => (
    <ComboboxItem key={option.value} value={option} disabled={option.disabled}>
      {renderOption ? renderOption(option) : option.label}
    </ComboboxItem>
  );

  return (
    <ComboboxContent className="min-w-(--anchor-width)">
      <ComboboxInput showTrigger={false} placeholder={searchPlaceholder}>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </ComboboxInput>
      {loading || error ? (
        <div className="p-3 text-sm" role={loading ? "status" : "alert"}>
          {loading ? "Loading…" : error}
        </div>
      ) : (
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
      )}
      {virtualizerRef ? (
        <VirtualAutocompleteList<T> ref={virtualizerRef} renderOption={renderOption} />
      ) : (
        <ComboboxList>
          {(entry: T | (G & OptionGroup<T> & { items: T[] }), index: number) =>
            "items" in entry ? (
              <Fragment key={entry.label}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroup items={entry.items}>
                  <ComboboxLabel className="flex items-center gap-2 [&_svg:not([class*='size-'])]:size-3.5">
                    {renderGroupLabel ? renderGroupLabel(entry) : entry.label}
                  </ComboboxLabel>
                  <ComboboxCollection>{renderItem}</ComboboxCollection>
                </ComboboxGroup>
              </Fragment>
            ) : (
              renderItem(entry)
            )
          }
        </ComboboxList>
      )}
    </ComboboxContent>
  );
};
