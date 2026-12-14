"use client";

import { Command } from "@acciiio/ui/command";
import { toast } from "@acciiio/ui/sonner";

export const LabExampleCommand = () => {
  return (
    <Command
      items={[
        { label: "New document", value: "new", shortcut: "N" },
        { label: "Open project", value: "open" },
        { label: "Archive", value: "archive", disabled: true },
      ]}
      onSelect={(value) => toast(`Command: ${value}`)}
    />
  );
};
