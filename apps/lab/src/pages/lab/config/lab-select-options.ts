import type { SelectOption } from "@acciiio/ui/select";

export const STATUS_OPTIONS: SelectOption[] = [
  { value: "received", label: "Received" },
  { value: "dispatched", label: "Dispatched" },
  { value: "in-transit", label: "In transit" },
  { value: "delivered", label: "Completed" },
  { value: "canceled", label: "Canceled", disabled: true },
];

export const PRIORITY_OPTIONS: SelectOption[] = [
  { value: "high", label: "High" },
  { value: "normal", label: "Normal" },
  { value: "low", label: "Low" },
];
