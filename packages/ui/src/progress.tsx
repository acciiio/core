"use client";

import { Progress as Primitive } from "@base-ui/react/progress";
import { cn } from "cn";

type ProgressProps = Omit<Primitive.Root.Props, "children" | "className"> & {
  className?: string;
  label?: string;
};

export const Progress = ({ label, className, value, ...props }: ProgressProps) => (
  <Primitive.Root
    data-slot="progress"
    className={cn("grid w-full gap-2 text-sm", className)}
    value={value}
    {...props}
  >
    {label && (
      <div className="flex justify-between">
        <Primitive.Label>{label}</Primitive.Label>
        {value !== null && <Primitive.Value />}
      </div>
    )}
    <Primitive.Track className="h-2 overflow-hidden rounded-full bg-muted">
      {value === null ? (
        <div className="h-full w-full animate-pulse rounded-full bg-primary/60 motion-reduce:animate-none" />
      ) : (
        <Primitive.Indicator className="h-full rounded-full bg-primary transition-[width]" />
      )}
    </Primitive.Track>
  </Primitive.Root>
);
