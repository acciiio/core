import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { statusClasses } from "./status.js";

// Ours: retain the Core status palette and sizes.
export const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&:is(a,button)]:cursor-pointer [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      size: { sm: "px-1.5 text-[11px]", default: "px-2 py-0.5 text-xs", lg: "px-3 py-1 text-sm" },
      variant: {
        default: "bg-primary text-primary-foreground [&:is(a)]:hover:bg-primary/80",
        secondary: "bg-secondary text-secondary-foreground [&:is(a)]:hover:bg-secondary/80",
        ...statusClasses,
        outline:
          "border-border text-foreground [&:is(a)]:hover:bg-muted [&:is(a)]:hover:text-muted-foreground",
        ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type BadgeProps = useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;
export const Badge = ({ className, variant = "default", size, render, ...props }: BadgeProps) => {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant, size }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
};
