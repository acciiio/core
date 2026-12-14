import type { SelectOption } from "@acciiio/ui/select";
import type { ToastOptions } from "@acciiio/ui/sonner";

export type ToastType = "default" | "success" | "info" | "warning" | "error" | "loading";
export type ToastStylePreset = "default" | "accent" | "pill" | "large";

export const TOAST_POSITION_OPTIONS: SelectOption[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

export const TOAST_TYPE_OPTIONS: SelectOption[] = [
  { value: "default", label: "Default" },
  { value: "success", label: "Success" },
  { value: "info", label: "Info" },
  { value: "warning", label: "Warning" },
  { value: "error", label: "Error" },
  { value: "loading", label: "Loading" },
];

export const TOAST_STYLE_OPTIONS: SelectOption[] = [
  { value: "default", label: "Default" },
  { value: "accent", label: "Left border" },
  { value: "pill", label: "Rounded corners" },
  { value: "large", label: "Large text" },
];

// sonner's own CSS uses attribute selectors, so Tailwind classes need `!` to win.
export const TOAST_STYLE_CLASSNAMES: Record<ToastStylePreset, ToastOptions["classNames"]> = {
  default: undefined,
  accent: { toast: "border-l-4! border-l-primary!" },
  pill: { toast: "rounded-full! px-6!" },
  large: { title: "text-base!", description: "text-sm!" },
};
