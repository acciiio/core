"use client";

import { InputOTP as InputOtp } from "@acciiio/ui/input-otp";
import { toast } from "@acciiio/ui/sonner";

export const LabExampleOtp = () => {
  return (
    <div className="grid gap-2">
      <label htmlFor="otp">Verification code</label>
      <InputOtp id="otp" name="code" onValueComplete={() => toast("Code complete")} />
    </div>
  );
};
