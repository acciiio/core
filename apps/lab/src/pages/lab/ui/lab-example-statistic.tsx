"use client";

import { Statistic } from "@acciiio/ui/statistic";

export const LabExampleStatistic = () => {
  return (
    <div className="grid gap-4 @lg/examples:grid-cols-2">
      <Statistic label="Orders" value="1,248" change={12} />
      <Statistic label="Response time" value="120 ms" change={-8} lowerIsBetter />
    </div>
  );
};
