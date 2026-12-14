import type { RadioOption } from "@acciiio/ui/radio-group";

export const SERVICE_OPTIONS: RadioOption[] = [
  { value: "standard", label: "Standard", description: "Delivery takes 1–2 days." },
  { value: "express", label: "Express", description: "Same-day delivery costs extra." },
  { value: "scheduled", label: "Scheduled", description: "Choose a delivery date." },
];

export const PAYMENT_OPTIONS: RadioOption[] = [
  { value: "prepaid", label: "Prepaid" },
  { value: "cod", label: "Pay on delivery" },
  { value: "credit", label: "Credit (monthly billing)", disabled: true },
];

export const PERIOD_OPTIONS: RadioOption[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];
