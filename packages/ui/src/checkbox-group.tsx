"use client";

import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, type Ref, useId, useMemo } from "react";

import { Checkbox } from "./checkbox.js";
import { ChoiceField } from "./choice-field.js";

export interface CheckboxOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

type CheckboxGroupProps<T extends CheckboxOption> = Omit<
  ComponentProps<"div">,
  "defaultValue" | "onChange" | "children" | "ref"
> & {
  options: T[];
  /** The checked options' `value`s. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Every checked option is submitted under this name (`FormData.getAll(name)`). */
  name?: string;
  disabled?: boolean;
  orientation?: "vertical" | "horizontal";
  /** `card` makes each option a bordered, fully clickable box. */
  variant?: "default" | "card";
  /** Adds a parent checkbox that checks or unchecks every enabled option. */
  showSelectAll?: boolean;
  selectAllLabel?: ReactNode;
  /** Renders an option's label; defaults to `label` (and `description`). */
  renderOption?: (option: NoInfer<T>) => ReactNode;
  /** Reaches the first checkbox, so a form can focus the group (React Hook Form's `field.ref`). */
  ref?: Ref<HTMLElement>;
};

export const CheckboxGroup = <T extends CheckboxOption>({
  options,
  value,
  defaultValue,
  onChange,
  name,
  disabled,
  orientation = "vertical",
  variant = "default",
  showSelectAll = false,
  selectAllLabel = "Select all",
  renderOption,
  ref,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: CheckboxGroupProps<T>) => {
  const idPrefix = useId();
  const enabledValues = useMemo(
    () =>
      showSelectAll
        ? options.filter((option) => !option.disabled).map((option) => option.value)
        : undefined,
    [options, showSelectAll],
  );

  const selectAllId = `${idPrefix}-select-all`;
  const fields = useMemo(() => {
    return options.map((option, index) => {
      const id = `${idPrefix}-${option.value}`;
      return (
        <ChoiceField
          key={option.value}
          id={id}
          variant={variant}
          disabled={disabled || option.disabled}
          label={renderOption ? renderOption(option) : option.label}
          description={renderOption ? undefined : option.description}
        >
          <Checkbox
            ref={index === 0 ? ref : undefined}
            id={id}
            name={name}
            value={option.value}
            disabled={option.disabled}
            aria-invalid={ariaInvalid}
          />
        </ChoiceField>
      );
    });
  }, [options, idPrefix, variant, disabled, renderOption, ref, name, ariaInvalid]);

  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue) => onChange?.(nextValue)}
      allValues={enabledValues}
      disabled={disabled}
      className={cn(
        "flex gap-3",
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap gap-x-6 *:w-auto",
        className,
      )}
      {...props}
    >
      {showSelectAll && (
        <ChoiceField id={selectAllId} variant={variant} label={selectAllLabel}>
          <Checkbox id={selectAllId} parent aria-invalid={ariaInvalid} />
        </ChoiceField>
      )}
      {fields}
    </CheckboxGroupPrimitive>
  );
};
