import { cn } from "cn";

import { Alert, type AlertProps } from "./alert.js";

export const Banner = ({ className, variant = "info", ...props }: AlertProps) => (
  <Alert
    data-slot="banner"
    variant={variant}
    className={cn("rounded-none border-x-0 px-5 py-3", className)}
    {...props}
  />
);
