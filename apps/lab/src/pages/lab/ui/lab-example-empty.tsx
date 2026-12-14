"use client";

import { Button } from "@acciiio/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@acciiio/ui/empty";
import { toast } from "@acciiio/ui/toast";

export const LabExampleEmpty = () => {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No matches</EmptyTitle>
        <EmptyDescription>Try a different keyword.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={() => toast.add({ title: "Filters cleared" })}>
          Clear filters
        </Button>
      </EmptyContent>
    </Empty>
  );
};
