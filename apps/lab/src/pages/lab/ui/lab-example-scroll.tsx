"use client";

import { ScrollArea } from "@acciiio/ui/scroll-area";

export const LabExampleScroll = () => {
  return (
    <ScrollArea className="h-36 rounded-lg border">
      <ol className="divide-y">
        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
          <li key={n} className="px-4 py-2">
            Delivery {n}
          </li>
        ))}
      </ol>
    </ScrollArea>
  );
};
