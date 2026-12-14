"use client";

import { CountedTextarea } from "@acciiio/ui/textarea";

export const LabExampleCount = () => {
  return (
    <CountedTextarea aria-label="Summary" placeholder="Write a short summary" maxLength={80} />
  );
};
