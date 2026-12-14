import {
  TOAST_STYLE_CLASSNAMES,
  type ToastStylePreset,
  type ToastType,
} from "../config/lab-toast-options";

export interface ToastPlaygroundSettings {
  // Toaster (app-wide) props
  position: string;
  expand: boolean;
  visibleToasts: number | null;
  gap: number | null;
  // toast() call options
  type: ToastType;
  title: string;
  description: string;
  duration: number | null;
  isPersistent: boolean;
  closeButton: boolean;
  richColors: boolean;
  invert: boolean;
  dismissible: boolean;
  hasAction: boolean;
  hasCancel: boolean;
  stylePreset: ToastStylePreset;
}

export const DEFAULT_TOAST_PLAYGROUND_SETTINGS: ToastPlaygroundSettings = {
  position: "bottom-right",
  expand: false,
  visibleToasts: null,
  gap: null,
  type: "success",
  title: "Saved",
  description: "Order ORD-2026-0142",
  duration: null,
  isPersistent: false,
  closeButton: false,
  richColors: false,
  invert: false,
  dismissible: true,
  hasAction: false,
  hasCancel: false,
  stylePreset: "default",
};

const formatProps = (entries: [string, string][]) =>
  entries.map(([key, value]) => `  ${key}={${value}}`).join("\n");

/** The code that reproduces the playground settings; only non-default options are listed. */
export const buildToastCode = (settings: ToastPlaygroundSettings) => {
  const toasterProps: [string, string][] = [[`position`, JSON.stringify(settings.position)]];
  if (settings.expand) toasterProps.push(["expand", "true"]);
  if (settings.visibleToasts !== null)
    toasterProps.push(["visibleToasts", String(settings.visibleToasts)]);
  if (settings.gap !== null) toasterProps.push(["gap", String(settings.gap)]);

  const options: string[] = [];
  if (settings.description) options.push(`description: ${JSON.stringify(settings.description)}`);
  if (settings.isPersistent) options.push("duration: Infinity");
  else if (settings.duration !== null) options.push(`duration: ${settings.duration}`);
  if (settings.closeButton) options.push("closeButton: true");
  if (settings.richColors) options.push("richColors: true");
  if (settings.invert) options.push("invert: true");
  if (!settings.dismissible) options.push("dismissible: false");
  if (settings.hasAction) options.push(`action: { label: "Undo", onClick: () => {} }`);
  if (settings.hasCancel) options.push(`cancel: { label: "Close", onClick: () => {} }`);
  const classNames = TOAST_STYLE_CLASSNAMES[settings.stylePreset];
  if (classNames) options.push(`classNames: ${JSON.stringify(classNames)}`);

  const call = settings.type === "default" ? "toast" : `toast.${settings.type}`;
  const args = [JSON.stringify(settings.title)];
  if (options.length > 0) args.push(`{\n  ${options.join(",\n  ")},\n}`);

  return `<Toaster\n${formatProps(toasterProps)}\n/>\n\n${call}(${args.join(", ")});`;
};
