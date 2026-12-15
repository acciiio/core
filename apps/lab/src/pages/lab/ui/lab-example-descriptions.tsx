"use client";

import { Badge } from "@acciiio/ui/badge";
import { Descriptions } from "@acciiio/ui/descriptions";

export const LabExampleDescriptions = () => {
  return (
    <Descriptions
      items={[
        { label: "Order", value: "ORD-017" },
        { label: "Status", value: <Badge variant="success">Delivered</Badge> },
        { label: "Contact", value: "delivery@example.com" },
      ]}
    />
  );
};
