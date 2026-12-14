import { cn } from "cn";
import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon } from "lucide-react";

import { Empty, type EmptyProps } from "./empty.js";
import { type Status, statusClasses } from "./status.js";

interface ResultProps extends EmptyProps {
  variant: Status;
}

export const Result = ({ variant, className, ...props }: ResultProps) => {
  const Icon = {
    success: CircleCheckIcon,
    info: InfoIcon,
    destructive: CircleAlertIcon,
    warning: TriangleAlertIcon,
  }[variant];
  return (
    <Empty
      icon={<Icon className={cn("rounded-full", statusClasses[variant])} />}
      className={cn("border-none py-10 text-lg", className)}
      {...props}
    />
  );
};
