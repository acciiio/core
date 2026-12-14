"use client";

import { Accordion as Primitive } from "@base-ui/react/accordion";
import { cn } from "cn";
import { ChevronDownIcon } from "lucide-react";

export const Accordion = Primitive.Root;

export const AccordionItem = ({ className, ...props }: Primitive.Item.Props) => (
  <Primitive.Item className={cn("border-b last:border-b-0", className)} {...props} />
);

export const AccordionTrigger = ({ className, children, ...props }: Primitive.Trigger.Props) => (
  <Primitive.Header>
    <Primitive.Trigger
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-sm py-3 text-left text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 data-disabled:cursor-not-allowed aria-expanded:[&_svg]:rotate-180",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon className="size-4 shrink-0 transition-transform" />
    </Primitive.Trigger>
  </Primitive.Header>
);

export const AccordionContent = ({ className, ...props }: Primitive.Panel.Props) => (
  <Primitive.Panel className={cn("pb-4 text-sm text-muted-foreground", className)} {...props} />
);
