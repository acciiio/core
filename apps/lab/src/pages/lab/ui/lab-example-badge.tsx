"use client";

import { Badge } from "@acciiio/ui/badge";
import { CheckIcon } from "lucide-react";

export const LabExampleBadge = () => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="sm">Default</Badge>
      <Badge variant="link" render={<a href="#alert" />}>
        View alerts
      </Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="secondary">Internal</Badge>
      <Badge variant="success">
        <CheckIcon />
        Paid
      </Badge>
      <Badge variant="info">In transit</Badge>
      <Badge variant="warning">On hold</Badge>
      <Badge variant="destructive" size="lg">
        Expired
      </Badge>
    </div>
  );
};
