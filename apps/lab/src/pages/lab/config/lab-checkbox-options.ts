import type { CheckboxOption } from "@acciiio/ui/checkbox-group";

export const CHANNEL_OPTIONS: CheckboxOption[] = [
  { value: "sms", label: "SMS", description: "Get dispatch and arrival updates by text." },
  { value: "email", label: "Email", description: "Receive statements and monthly reports." },
  { value: "push", label: "Push notifications", description: "Requires the app.", disabled: true },
];

export const CARGO_OPTIONS: CheckboxOption[] = [
  { value: "general", label: "Standard" },
  { value: "refrigerated", label: "Chilled" },
  { value: "frozen", label: "Frozen" },
  { value: "fragile", label: "Fragile" },
  { value: "hazardous", label: "Hazardous materials" },
];
