"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { cn } from "cn";

interface SegmentedControlProps {
  label: string;
  options: { value: string; label: React.ReactNode; disabled?: boolean }[];
  name?: string;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const SegmentedControl = ({
  label,
  options,
  onChange,
  className,
  ...props
}: SegmentedControlProps) => (
  <RadioGroup
    data-slot="segmented-control"
    aria-label={label}
    onValueChange={onChange}
    className={cn(
      "inline-flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1",
      className,
    )}
    {...props}
  >
    {options.map((item) => (
      <Radio.Root
        key={item.value}
        value={item.value}
        disabled={item.disabled}
        className="flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-checked:bg-background data-checked:text-foreground data-checked:shadow-sm data-disabled:cursor-not-allowed data-disabled:opacity-50"
      >
        {item.label}
      </Radio.Root>
    ))}
  </RadioGroup>
);
