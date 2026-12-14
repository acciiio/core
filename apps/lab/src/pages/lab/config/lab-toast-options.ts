import type { SelectOption } from "@acciiio/ui/select";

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

export const TOAST_STYLE_CLASSES: Record<ToastStylePreset, string> = {
  default: "",
  accent: "border-l-4 border-l-primary",
  pill: "rounded-full px-2",
  large: "*:data-[slot=toast-content]:**:data-[slot=toast-title]:text-base",
};

const colors: Record<ToastType, string> = {
  default: "",
  loading: "",
  success: "border-success-border bg-success text-success-foreground",
  info: "border-info-border bg-info text-info-foreground",
  warning: "border-warning-border bg-warning text-warning-foreground",
  error: "border-destructive bg-destructive/10 text-destructive",
};
export const toastClasses = (
  type: ToastType,
  style: ToastStylePreset,
  richColors: boolean,
  invert: boolean,
) =>
  [
    richColors && colors[type],
    invert && "bg-foreground text-background",
    TOAST_STYLE_CLASSES[style],
  ]
    .filter(Boolean)
    .join(" ");
