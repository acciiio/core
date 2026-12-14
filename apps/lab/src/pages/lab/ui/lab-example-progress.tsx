"use client";

import { Progress } from "@acciiio/ui/progress";

export const LabExampleProgress = () => {
  return (
    <div className="grid gap-5">
      <Progress label="Transferring files" value={68} />
      <Progress label="Preparing archive" value={null} />
    </div>
  );
};
