"use client";

import { Steps } from "@acciiio/ui/steps";

export const LabExampleSteps = () => {
  return (
    <Steps
      current={1}
      steps={[
        { label: "Address" },
        { label: "Delivery", description: "Select a service" },
        { label: "Payment" },
      ]}
    />
  );
};
