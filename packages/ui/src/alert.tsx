"use client";

import { cn } from "cn";
import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "./button.js";
import { type Status, statusClasses } from "./status.js";

type AlertTitleProps = React.ComponentProps<"div">;
export const AlertTitle = ({ className, ...props }: AlertTitleProps) => {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
};

type AlertDescriptionProps = React.ComponentProps<"div">;
export const AlertDescription = ({ className, ...props }: AlertDescriptionProps) => {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance group-data-[variant=default]/alert:text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className,
      )}
      {...props}
    />
  );
};

type AlertActionProps = React.ComponentProps<"div">;
export const AlertAction = ({ className, ...props }: AlertActionProps) => {
  return (
    <div
      data-slot="alert-action"
      className={cn("flex flex-wrap gap-2 pt-2", className)}
      {...props}
    />
  );
};

// Ours: status colors, dismiss button and optional title/action shortcuts.
const icons = {
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  info: InfoIcon,
  destructive: CircleAlertIcon,
  default: InfoIcon,
};

export type AlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: Status | "default";
  title?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  dismissLabel?: string;
};

export const Alert = ({
  variant = "default",
  title,
  children,
  action,
  dismissible,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  ...props
}: AlertProps) => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  const Icon = icons[variant];
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role={variant === "destructive" ? "alert" : "status"}
      className={cn(
        "group/alert flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm",
        variant === "default" ? "bg-card text-card-foreground" : statusClasses[variant],
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1 break-words">
        {title && <AlertTitle>{title}</AlertTitle>}
        {title && children ? <AlertDescription>{children}</AlertDescription> : children}
        {action && <AlertAction>{action}</AlertAction>}
      </div>
      {dismissible && (
        <Button
          type="button"
          aria-label={dismissLabel}
          size="icon-xs"
          variant="ghost"
          className="-mt-0.5"
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        >
          <XIcon />
        </Button>
      )}
    </div>
  );
};
