"use client";

import { RichTextEditor } from "@acciiio/ui/rich-text-editor";

export const LabExampleEditor = () => {
  return (
    <RichTextEditor
      label="Project notes"
      name="body"
      defaultValue={{
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [{ type: "text", text: "Select these words and try Bold." }],
          },
        ],
      }}
    />
  );
};
