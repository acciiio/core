"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "cn";

type InputOtpProps = Omit<OTPField.Root.Props, "length" | "children" | "onValueChange"> & {
  length?: number;
  onChange?: (value: string) => void;
};
// biome-ignore lint/style/useNamingConvention: match Base UI's OTP abbreviation.
export const InputOTP = ({ length = 6, className, onChange, ...props }: InputOtpProps) => (
  <OTPField.Root
    data-slot="input-otp"
    length={length}
    onValueChange={onChange}
    className={cn("flex gap-1.5", className)}
    {...props}
  >
    {Array.from({ length }, (_, i) => i + 1).map((slot) => (
      <OTPField.Input
        key={slot}
        aria-label={slot === 1 ? undefined : `Character ${slot} of ${length}`}
        className="h-11 w-10 min-w-0 rounded-md border border-input bg-transparent text-center text-lg font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      />
    ))}
  </OTPField.Root>
);
