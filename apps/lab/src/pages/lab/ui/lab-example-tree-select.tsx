"use client";

import { TreeSelect } from "@acciiio/ui/tree-select";

export const LabExampleTreeSelect = () => {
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
  return <TreeSelect label="Destination" name="folder" nodes={nodes} defaultValue="archive" />;
};
