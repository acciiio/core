import { cn } from "cn";

export const Kbd = ({ className, ...props }: React.ComponentProps<"kbd">) => (
  <kbd
    data-slot="kbd"
    className={cn(
      "inline-flex min-w-5 items-center justify-center rounded border border-b-2 bg-muted px-1.5 py-0.5 font-sans text-xs font-medium text-muted-foreground",
      className,
    )}
    {...props}
  />
);
