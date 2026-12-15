"use client";

import { cn } from "cn";
import { Group, Panel, Separator, type SeparatorProps } from "react-resizable-panels";

export const Resizable = Group;

export const ResizablePanel = Panel;

export const ResizableHandle = ({ className, ...props }: SeparatorProps) => (
  <Separator
    data-slot="resizable-handle"
    className={cn(
      "w-1 bg-border hover:bg-ring focus-visible:bg-ring focus-visible:outline-2 focus-visible:outline-ring aria-[orientation=horizontal]:h-1 aria-[orientation=horizontal]:w-full",
      className,
    )}
    {...props}
  />
);
