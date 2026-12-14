"use client";

import { CircleAlertIcon } from "lucide-react";

import { Button } from "./button.js";
import { Empty, type EmptyProps } from "./empty.js";

interface ErrorStateProps extends EmptyProps {
  onRetry?: () => void;
  retryLabel?: string;
}

export const ErrorState = ({
  onRetry,
  retryLabel = "Try again",
  children,
  ...props
}: ErrorStateProps) => (
  <div data-slot="error-state" role="alert">
    <Empty icon={<CircleAlertIcon className="text-destructive" />} {...props}>
      {onRetry && (
        <Button type="button" variant="outline" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
      {children}
    </Empty>
  </div>
);
