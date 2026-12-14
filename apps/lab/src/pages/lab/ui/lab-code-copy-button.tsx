"use client";
import { CopyButton } from "@acciiio/ui/copy-button";
export const LabCodeCopyButton = ({ code }: { code: string }) => (
  <CopyButton label="Copy code" value={code} className="absolute top-2 right-2" />
);
