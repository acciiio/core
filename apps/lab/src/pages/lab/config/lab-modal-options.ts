import type { SelectOption } from "@acciiio/ui/select";

export const MODAL_POSITION_OPTIONS: SelectOption[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "center-left", label: "Center left" },
  { value: "center", label: "Center (default)" },
  { value: "center-right", label: "Center right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

export const MODAL_FIXED_OPTIONS: SelectOption[] = [
  { value: "both", label: "Title and buttons (default)" },
  { value: "header", label: "Title only" },
  { value: "footer", label: "Buttons only" },
  { value: "none", label: "None" },
];

// Footer layouts are plain Tailwind on `classNames.footer`, not options.
export const MODAL_FOOTER_CLASS_OPTIONS: SelectOption[] = [
  { value: "sm:justify-end", label: "Right (default)" },
  { value: "sm:justify-center", label: "Center" },
  { value: "sm:justify-start", label: "Left" },
  { value: "*:flex-1", label: "Equal widths" },
  { value: "sm:*:first:mr-auto", label: "First button on the left" },
];

// Widths are plain Tailwind on `className`.
export const MODAL_WIDTH_CLASS_OPTIONS: SelectOption[] = [
  { value: "sm:max-w-sm", label: "Small" },
  { value: "sm:max-w-md", label: "Default" },
  { value: "sm:max-w-lg", label: "Large" },
  { value: "sm:max-w-3xl", label: "Extra large" },
];

export interface LabOrder {
  id: string;
  customer: string;
  quantity: number;
  memo: string;
}

export const LAB_ORDERS: LabOrder[] = [
  { id: "ORD-2026-0142", customer: "Hanbit Trading", quantity: 12, memo: "" },
  { id: "ORD-2026-0143", customer: "Daesung Distribution", quantity: 4, memo: "Morning pickup" },
  { id: "ORD-2026-0144", customer: "West Sea Foods", quantity: 30, memo: "" },
  { id: "ORD-2026-0145", customer: "Hanbit Supply", quantity: 8, memo: "Chilled" },
];

export const LONG_CONTENT_LINES = Array.from(
  { length: 30 },
  (_, index) => `${index + 1}. Sample terms for freight pickup and delivery.`,
);
