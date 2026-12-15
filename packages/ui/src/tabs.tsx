"use client";

import { Tabs as Primitive } from "@base-ui/react/tabs";
import { cn } from "cn";

export const Tabs = ({ className, ...props }: Primitive.Root.Props) => (
  <Primitive.Root
    data-slot="tabs"
    className={cn("flex min-w-0 flex-col gap-3 data-[orientation=vertical]:flex-row", className)}
    {...props}
  />
);

type TabsListProps = Primitive.List.Props & { variant?: "default" | "line" };

export const TabsList = ({ className, variant = "default", ...props }: TabsListProps) => (
  <Primitive.List
    data-variant={variant}
    className={cn(
      "group/tabs flex w-fit max-w-full shrink-0 gap-1 overflow-auto text-muted-foreground data-[orientation=vertical]:flex-col",
      variant === "default"
        ? "rounded-lg bg-muted p-1"
        : "border-b data-[orientation=vertical]:border-r data-[orientation=vertical]:border-b-0",
      className,
    )}
    {...props}
  />
);

export const TabsTrigger = ({ className, ...props }: Primitive.Tab.Props) => (
  <Primitive.Tab
    className={cn(
      "flex cursor-pointer items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap outline-none group-data-[variant=line]/tabs:rounded-none group-data-[variant=line]/tabs:underline-offset-4 group-data-[variant=line]/tabs:shadow-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-disabled:cursor-not-allowed data-disabled:opacity-50 data-active:bg-background data-active:text-foreground data-active:shadow-xs group-data-[variant=line]/tabs:data-active:underline",
      className,
    )}
    {...props}
  />
);

export const TabsContent = ({ className, ...props }: Primitive.Panel.Props) => (
  <Primitive.Panel
    className={cn(
      "min-w-0 flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className,
    )}
    {...props}
  />
);
