"use client";

import { CopyButton } from "@acciiio/ui/copy-button";

export const LabExampleCopy = () => {
  const reference = "ORD-2026-0017";
  return (
    <div className="flex items-center gap-2">
      <code>{reference}</code>
      <CopyButton value={reference} label="Copy reference" />
    </div>
  );
};
