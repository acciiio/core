"use client";

import { useSingleSelection } from "@acciiio/hooks/use-single-selection";
import { isOptionGroups, type OptionGroup } from "@acciiio/utils/option-groups";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "cn";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { type ComponentProps, Fragment, type ReactNode, useMemo } from "react";

import { CHEVRON_SWAP_CLASSES, SelectionClearButton } from "./selection-clear-button.js";

// shadcn names this `Select`; renamed so our `Select` (at the end of this file) can take the name.
export const SelectRoot = SelectPrimitive.Root;

type SelectGroupProps = SelectPrimitive.Group.Props;

export const SelectGroup = ({ className, ...props }: SelectGroupProps) => {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  );
};

type SelectValueProps = SelectPrimitive.Value.Props;

export const SelectValue = ({ className, ...props }: SelectValueProps) => {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  );
};

type SelectTriggerProps = SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default" | "lg";
};

export const SelectTrigger = ({
  className,
  size = "default",
  children,
  ...props
}: SelectTriggerProps) => {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-fit cursor-pointer items-center justify-between gap-1.5 rounded-md border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=lg]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={<ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />}
      />
    </SelectPrimitive.Trigger>
  );
};

type SelectContentProps = SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >;

export const SelectContent = ({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectContentProps) => {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className,
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
};

type SelectLabelProps = SelectPrimitive.GroupLabel.Props;

export const SelectLabel = ({ className, ...props }: SelectLabelProps) => {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
};

type SelectItemProps = SelectPrimitive.Item.Props;

export const SelectItem = ({ className, children, ...props }: SelectItemProps) => {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
};

type SelectSeparatorProps = SelectPrimitive.Separator.Props;

export const SelectSeparator = ({ className, ...props }: SelectSeparatorProps) => {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
};

type SelectScrollUpButtonProps = ComponentProps<typeof SelectPrimitive.ScrollUpArrow>;

export const SelectScrollUpButton = ({ className, ...props }: SelectScrollUpButtonProps) => {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
};

type SelectScrollDownButtonProps = ComponentProps<typeof SelectPrimitive.ScrollDownArrow>;

export const SelectScrollDownButton = ({ className, ...props }: SelectScrollDownButtonProps) => {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  );
};

// Ours: a select with the same props and clear behavior as `Autocomplete` (conventions 10.7).

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

type SelectProps<T extends SelectOption, G extends object> = Omit<
  ComponentProps<"button">,
  "value" | "defaultValue" | "onChange" | "children"
> & {
  /**
   * A flat list, or groups shown under headings with separators between them. Extra fields on
   * options and groups reach the render props typed when the data has a declared type.
   */
  options: T[] | (G & OptionGroup<T>)[];
  controlSize?: SelectTriggerProps["size"];
  /** Renders the inside of one list item; defaults to its `label`. */
  renderOption?: (option: NoInfer<T>) => ReactNode;
  /** Renders the inside of a group heading; defaults to its `label`. */
  renderGroupLabel?: (group: NoInfer<G & OptionGroup<T>>) => ReactNode;
  /** Renders the selected option in the trigger; defaults to its `label`. */
  renderValue?: (option: NoInfer<T>) => ReactNode;
  /** The selected option's `value`; `""` means nothing is selected. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const Select = <T extends SelectOption, G extends object = object>({
  options,
  renderOption,
  renderGroupLabel,
  renderValue,
  controlSize,
  value,
  defaultValue = "",
  onChange,
  name,
  disabled,
  placeholder = "Select an option",
  className,
  onKeyDown,
  ...props
}: SelectProps<T, G>) => {
  const { currentValue, selectedOption, isClearable, handleChange, handleKeyDown } =
    useSingleSelection<T, G>({ options, value, defaultValue, onChange, disabled, onKeyDown });

  const optionList = useMemo(
    () => (
      <SelectOptions<T, G>
        options={options}
        renderOption={renderOption}
        renderGroupLabel={renderGroupLabel}
      />
    ),
    [options, renderOption, renderGroupLabel],
  );

  return (
    <SelectRoot
      value={currentValue === "" ? null : currentValue}
      onValueChange={(nextValue) => handleChange(nextValue ?? "")}
      name={name}
      form={props.form}
      disabled={disabled}
    >
      <div
        data-slot="select"
        data-clearable={isClearable || undefined}
        className={cn("group/selection relative w-full", className)}
      >
        <SelectTrigger
          size={controlSize}
          className={cn("w-full", CHEVRON_SWAP_CLASSES)}
          onKeyDown={handleKeyDown}
          {...props}
        >
          <SelectValue placeholder={placeholder}>
            {selectedOption && (renderValue?.(selectedOption) ?? selectedOption.label)}
          </SelectValue>
        </SelectTrigger>
        {isClearable && <SelectionClearButton onClick={() => handleChange("")} />}
      </div>
      <SelectContent alignItemWithTrigger={false} align="start" sideOffset={6}>
        {optionList}
      </SelectContent>
    </SelectRoot>
  );
};

// Let the portal mount the options only when the popup or keyboard navigation needs them.
type SelectOptionsProps<T extends SelectOption, G extends object> = Pick<
  SelectProps<T, G>,
  "options" | "renderOption" | "renderGroupLabel"
>;

const SelectOptions = <T extends SelectOption, G extends object>({
  options,
  renderOption,
  renderGroupLabel,
}: SelectOptionsProps<T, G>) => {
  const renderItem = (option: T) => (
    <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
      {renderOption ? renderOption(option) : option.label}
    </SelectItem>
  );

  return isOptionGroups<T, G>(options)
    ? options.map((group, index) => (
        <Fragment key={group.label}>
          {index > 0 && <SelectSeparator />}
          <SelectGroup>
            <SelectLabel className="flex items-center gap-2 [&_svg:not([class*='size-'])]:size-3.5">
              {renderGroupLabel ? renderGroupLabel(group) : group.label}
            </SelectLabel>
            {group.options.map(renderItem)}
          </SelectGroup>
        </Fragment>
      ))
    : options.map(renderItem);
};
