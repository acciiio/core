"use client";

import { ScrollArea as Primitive } from "@base-ui/react/scroll-area";
import { cn } from "cn";

export const ScrollArea = ({ className, children, ...props }: Primitive.Root.Props) => (
  <Primitive.Root
    data-slot="scroll-area"
    className={cn("relative min-h-0 overflow-hidden", className)}
    {...props}
  >
    <Primitive.Viewport className="h-full w-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
      <Primitive.Content>{children}</Primitive.Content>
    </Primitive.Viewport>
    {(["horizontal", "vertical"] as const).map((axis) => (
      <Primitive.Scrollbar
        key={axis}
        orientation={axis}
        className={cn(
          "m-0.5 flex touch-none rounded-full opacity-0 transition-opacity select-none data-hovering:opacity-100 data-scrolling:opacity-100",
          axis === "vertical" ? "w-1.5" : "h-1.5",
        )}
      >
        <Primitive.Thumb className="flex-1 rounded-full bg-muted-foreground/60" />
      </Primitive.Scrollbar>
    ))}
    <Primitive.Corner />
  </Primitive.Root>
);
