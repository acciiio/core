"use client";

import { FormattedInput } from "@acciiio/ui/formatted-input";

export const LabExampleFormatted = () => {
  return (
    <FormattedInput
      aria-label="Mobile number"
      name="phone"
      defaultValue="01012345678"
      maxDigits={11}
      format={(digits) =>
        [digits.slice(0, 3), digits.slice(3, 7), digits.slice(7)].filter(Boolean).join("-")
      }
    />
  );
};
