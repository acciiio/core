"use client";

import { cn } from "cn";
import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "./button.js";
import { type Status, statusClasses } from "./status.js";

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
        "flex items-start gap-3 rounded-lg border p-4 text-sm",
        variant === "default" ? "bg-card text-card-foreground" : statusClasses[variant],
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1 break-words">
        {title && <div className="font-semibold">{title}</div>}
        {children && <div>{children}</div>}
        {action && <div className="pt-2">{action}</div>}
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
