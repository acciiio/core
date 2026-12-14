"use client";

import { Timeline } from "@acciiio/ui/timeline";

export const LabExampleTimeline = () => {
  return (
    <Timeline
      items={[
        { id: "a", title: "Order confirmed", dateTime: "2026-12-10" },
        { id: "b", title: "Shipped", dateTime: "2026-12-11", description: "Handed to the courier" },
        { id: "c", title: "Delivered", dateTime: "2026-12-12" },
      ]}
    />
  );
};
