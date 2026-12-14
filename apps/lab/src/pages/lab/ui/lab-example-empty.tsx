"use client";

import { Button } from "@acciiio/ui/button";
import { Empty } from "@acciiio/ui/empty";
import { toast } from "@acciiio/ui/sonner";

export const LabExampleEmpty = () => {
  return (
    <Empty title="No matches" description="Try a different keyword.">
      <Button variant="outline" onClick={() => toast("Filters cleared")}>
        Clear filters
      </Button>
    </Empty>
  );
};
