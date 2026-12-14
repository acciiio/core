"use client";

import { Slider as Primitive } from "@base-ui/react/slider";
import { cn } from "cn";

type SliderProps<V extends number | readonly number[]> = Omit<
  Primitive.Root.Props<V>,
  "children" | "onValueChange" | "onChange" | "orientation"
> & { label: string; onChange?: Primitive.Root.Props<V>["onValueChange"] };

export const Slider = <V extends number | readonly number[]>({
  label,
  className,
  onChange,
  ...props
}: SliderProps<V>) => {
  const values = props.value ?? props.defaultValue;
  const count = Array.isArray(values) ? values.length : 1;
  return (
    <Primitive.Root<V>
      data-slot="slider"
      className={cn("w-full data-disabled:opacity-50", className)}
      onValueChange={onChange}
      {...props}
    >
      <div className="flex justify-between text-sm">
        <Primitive.Label>{label}</Primitive.Label>
        <Primitive.Value />
      </div>
      <Primitive.Control className="flex h-8 cursor-pointer touch-none items-center select-none data-dragging:cursor-grabbing data-disabled:cursor-not-allowed">
        <Primitive.Track className="relative h-1.5 w-full rounded-full bg-muted">
          <Primitive.Indicator className="rounded-full bg-primary" />
          {Array.from({ length: count }, (_, i) => i).map((index) => (
            <Primitive.Thumb
              key={index}
              index={index}
              aria-label={count === 1 ? label : `${label} ${index + 1}`}
              className="size-4 cursor-grab rounded-full border-2 border-primary bg-background shadow-sm focus-visible:ring-2 focus-visible:ring-ring data-dragging:cursor-grabbing data-disabled:cursor-not-allowed"
            />
          ))}
        </Primitive.Track>
      </Primitive.Control>
    </Primitive.Root>
  );
};
