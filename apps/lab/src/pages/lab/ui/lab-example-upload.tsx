"use client";

import { FileUpload } from "@acciiio/ui/file-upload";

export const LabExampleUpload = () => {
  return (
    <FileUpload name="attachments" multiple maxFiles={3} maxBytes={2000000} accept="image/*" />
  );
};
