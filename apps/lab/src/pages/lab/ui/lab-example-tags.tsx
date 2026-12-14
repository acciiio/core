"use client";

import { TagInput } from "@acciiio/ui/tag-input";

export const LabExampleTags = () => {
  return (
    <TagInput
      aria-label="Topics"
      name="topic"
      defaultValue={["Design", "Engineering"]}
      placeholder="Add a topic"
    />
  );
};
