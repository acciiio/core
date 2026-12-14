import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { statusClasses } from "./status.js";

export const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 rounded-full border font-medium whitespace-nowrap [&_svg]:size-[1em]",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground",
        ...statusClasses,
      },
      size: { sm: "px-1.5 text-[11px]", default: "px-2 py-0.5 text-xs", lg: "px-3 py-1 text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export const Badge = ({ variant, size, className, ...props }: BadgeProps) => (
  <span
    data-slot="badge"
    data-variant={variant ?? "default"}
    className={cn(badgeVariants({ variant, size }), className)}
    {...props}
  />
);
