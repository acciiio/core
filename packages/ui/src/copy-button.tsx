"use client";

import { CheckIcon, CopyIcon, TriangleAlertIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "./button.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip.js";

type CopyButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "value" | "onClick" | "children"
> & {
  value: string;
  label?: string;
  successLabel?: string;
  errorLabel?: string;
  onCopyResult?: (success: boolean) => void;
};

export const CopyButton = ({
  value,
  label = "Copy",
  successLabel = "Copied",
  errorLabel = "Copy failed",
  onCopyResult,
  ...props
}: CopyButtonProps) => {
  const [result, setResult] = useState<{ success: boolean }>();
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), 2000);
    return () => clearTimeout(timer);
  }, [result]);
  const handleCopy = async () => {
    let success = true;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      success = false;
    }
    setResult({ success });
    onCopyResult?.(success);
  };
  const message = result ? (result.success ? successLabel : errorLabel) : label;
  const Icon = result ? (result.success ? CheckIcon : TriangleAlertIcon) : CopyIcon;
  return (
    <Tooltip>
      <TooltipTrigger
        closeOnClick={false}
        render={
          <Button
            data-slot="copy-button"
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={message}
            onClick={handleCopy}
            {...props}
          />
        }
      >
        <Icon />
        <span className="sr-only" role="status">
          {result && message}
        </span>
      </TooltipTrigger>
      <TooltipContent>{message}</TooltipContent>
    </Tooltip>
  );
};
