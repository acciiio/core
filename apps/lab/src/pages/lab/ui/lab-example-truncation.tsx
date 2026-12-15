"use client";

import { CopyButton } from "@acciiio/ui/copy-button";
import { TruncatedText } from "@acciiio/ui/truncated-text";

export const LabExampleTruncation = () => {
  const email = "shipping-operations@international.example.com";
  return (
    <div className="grid gap-5">
      <TruncatedText>Fits</TruncatedText>
      <div className="flex w-full max-w-56 items-center gap-2">
        <TruncatedText>{email}</TruncatedText>
        <CopyButton label="Copy email" value={email} />
      </div>
      <TruncatedText lines={2} className="max-w-60">
        Review the delivery address, contact details and requested delivery date before dispatching
        this shipment.
      </TruncatedText>
    </div>
  );
};
