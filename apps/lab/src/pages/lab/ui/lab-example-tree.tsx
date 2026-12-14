"use client";

import { toast } from "@acciiio/ui/sonner";
import { Tree } from "@acciiio/ui/tree";

export const LabExampleTree = () => {
  const nodes = [
    {
      value: "home",
      label: "Workspace",
      children: [
        { value: "docs", label: "Documents", children: [{ value: "archive", label: "Archive" }] },
        { value: "media", label: "Media" },
      ],
    },
    { value: "shared", label: "Shared" },
  ];
  return (
    <Tree
      label="Files"
      nodes={nodes}
      defaultExpanded={["home"]}
      onChange={(value) => toast(value)}
    />
  );
};
