"use client";

import { Button } from "@acciiio/ui/button";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";

interface LabCodeCopyButtonProps {
  code: string;
}

export const LabCodeCopyButton = ({ code }: LabCodeCopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  };

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={isCopied ? "Copied" : "Copy code"}
      onClick={handleCopy}
      className="absolute top-2 right-2"
    >
      {isCopied ? <CheckIcon /> : <CopyIcon />}
    </Button>
  );
};
