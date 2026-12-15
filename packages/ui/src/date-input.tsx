"use client";

import { parseDateText, toDate, toDateValue } from "@acciiio/utils/date";
import { CalendarIcon } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import type { DateRange } from "react-day-picker";

import { Button } from "./button.js";
import { Calendar } from "./calendar.js";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText } from "./input-group.js";
import { ParsedTextInput } from "./parsed-text-input.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { useInputValue } from "./use-input-reset.js";

const DATE_PLACEHOLDER = "YYYY-MM-DD";
// The year dropdown otherwise stops at the current year, which rules out due dates next year.
const CALENDAR_PROPS = {
  captionLayout: "dropdown",
  startMonth: new Date(1900, 0),
  endMonth: new Date(new Date().getFullYear() + 10, 11),
  autoFocus: true,
} as const;

interface CalendarPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled?: boolean;
  /** The calendar. */
  children: ReactNode;
}

// The calendar button at the end of the box and the popover it opens.
const CalendarPopover = ({ open, onOpenChange, disabled, children }: CalendarPopoverProps) => {
  return (
    <InputGroupAddon align="inline-end">
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger
          render={
            <InputGroupButton size="icon-xs" aria-label="Open calendar" disabled={disabled} />
          }
        >
          <CalendarIcon />
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="max-h-(--available-height) w-auto max-w-(--available-width) gap-0 overflow-auto p-0"
        >
          {children}
        </PopoverContent>
      </Popover>
    </InputGroupAddon>
  );
};

type DateInputProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  /** "YYYY-MM-DD"; `""` means empty; any other text means the typed text is not a date. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

export const DateInput = ({
  value,
  defaultValue = "",
  onChange,
  disabled,
  readOnly,
  placeholder = DATE_PLACEHOLDER,
  className,
  ref,
  ...props
}: DateInputProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentValue, handleChange, input] = useInputValue(value, defaultValue, onChange, {
    ref,
    form: props.form,
    onReset: () => setIsOpen(false),
  });
  const selectedDate = toDate(currentValue);

  const handleSelect = (date: Date) => {
    handleChange(toDateValue(date));
    setIsOpen(false);
  };

  return (
    <InputGroup data-disabled={disabled || undefined} className={className}>
      <ParsedTextInput
        ref={input}
        value={currentValue}
        parse={parseDateText}
        onValueChange={handleChange}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        {...props}
      />
      <CalendarPopover open={isOpen} onOpenChange={setIsOpen} disabled={disabled || readOnly}>
        <Calendar
          {...CALENDAR_PROPS}
          mode="single"
          required
          selected={selectedDate}
          defaultMonth={selectedDate}
          onSelect={handleSelect}
        />
      </CalendarPopover>
    </InputGroup>
  );
};

export interface DateRangeValue {
  /** Same rules as `DateInput`'s value. */
  from: string;
  to: string;
}

export const EMPTY_DATE_RANGE: DateRangeValue = { from: "", to: "" };

type DateRangeInputProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  presets?: { label: string; range: () => DateRangeValue }[];
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
};

/**
 * `id`, `ref`, and the other input props go to the start date box. Two entries are submitted
 * under one `name`: `FormData.getAll(name)` gives [from, to].
 */
export const DateRangeInput = ({
  value,
  defaultValue = EMPTY_DATE_RANGE,
  presets,
  onChange,
  name,
  disabled,
  readOnly,
  placeholder = DATE_PLACEHOLDER,
  className,
  onBlur,
  ref,
  ...props
}: DateRangeInputProps) => {
  const [isOpen, setIsOpen] = useState(false);
  // The first click in the calendar picks the start; the value changes only after the second.
  const [pendingRange, setPendingRange] = useState<DateRange>();
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    setPendingRange(undefined);
  };

  const [currentValue, handleChange, input] = useInputValue(value, defaultValue, onChange, {
    ref,
    form: props.form,
    onReset: () => handleOpenChange(false),
  });
  const fromDate = toDate(currentValue.from);
  const selectedRange =
    pendingRange ?? (fromDate && { from: fromDate, to: toDate(currentValue.to) });
  const boxProps = { name, form: props.form, disabled, readOnly, placeholder, onBlur };

  const handleSelect = (range: DateRange | undefined) => {
    if (range?.from && range.to) {
      handleChange({ from: toDateValue(range.from), to: toDateValue(range.to) });
      handleOpenChange(false);
      return;
    }
    setPendingRange(range);
  };

  return (
    <InputGroup data-disabled={disabled || undefined} className={className}>
      <ParsedTextInput
        ref={input}
        value={currentValue.from}
        parse={parseDateText}
        onValueChange={(from) => handleChange({ ...currentValue, from })}
        {...boxProps}
        {...props}
      />
      <InputGroupText aria-hidden>~</InputGroupText>
      <ParsedTextInput
        value={currentValue.to}
        parse={parseDateText}
        onValueChange={(to) => handleChange({ ...currentValue, to })}
        {...boxProps}
        aria-label="End date"
        aria-invalid={props["aria-invalid"]}
      />
      <CalendarPopover
        open={isOpen}
        onOpenChange={handleOpenChange}
        disabled={disabled || readOnly}
      >
        {presets && (
          <div className="flex flex-wrap gap-1 border-b p-2">
            {presets.map(({ label, range }) => (
              <Button
                key={label}
                size="sm"
                type="button"
                variant="ghost"
                onClick={() => {
                  handleChange(range());
                  handleOpenChange(false);
                }}
              >
                {label}
              </Button>
            ))}
          </div>
        )}
        <Calendar
          {...CALENDAR_PROPS}
          mode="range"
          resetOnSelect
          numberOfMonths={2}
          selected={selectedRange}
          defaultMonth={fromDate}
          onSelect={handleSelect}
        />
      </CalendarPopover>
    </InputGroup>
  );
};
