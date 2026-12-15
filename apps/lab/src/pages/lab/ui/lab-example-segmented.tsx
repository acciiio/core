"use client";

import { SegmentedControl } from "@acciiio/ui/segmented-control";

export const LabExampleSegmented = () => {
  return (
    <SegmentedControl
      label="Period"
      defaultValue="week"
      options={[
        { label: "Day", value: "day" },
        { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ]}
    />
  );
};
