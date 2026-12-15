import { type ToastStylePreset, type ToastType, toastClasses } from "../config/lab-toast-options";

export interface ToastPlaygroundSettings {
  // Toaster (app-wide) props
  position: string;
  expand: boolean;
  visibleToasts: number | null;
  gap: number | null;
  // toast.add() options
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
  closeButton: true,
  richColors: false,
  invert: false,
  dismissible: true,
  hasAction: false,
  hasCancel: false,
  stylePreset: "default",
};

export const previewOptions = (settings: ToastPlaygroundSettings) => ({
  type: settings.type,
  title: settings.title,
  description: settings.description || undefined,
  timeout: settings.isPersistent ? 0 : (settings.duration ?? undefined),
  data: {
    className:
      toastClasses(settings.type, settings.stylePreset, settings.richColors, settings.invert) ||
      undefined,
    closeButton: settings.closeButton || settings.isPersistent || settings.type === "loading",
    dismissible: settings.dismissible,
    cancelLabel: settings.hasCancel ? "Close" : undefined,
  },
});

export const buildToastCode = (settings: ToastPlaygroundSettings) => {
  const props = [
    `position="${settings.position}"`,
    settings.expand && "expand",
    settings.visibleToasts !== null && `limit={${settings.visibleToasts}}`,
    settings.gap !== null && `gap={${settings.gap}}`,
  ].filter(Boolean);
  const options = JSON.stringify(previewOptions(settings), null, 2);
  const action = settings.hasAction
    ? ',\n  actionProps: { children: "Undo", onClick: () => toast.add({ title: "Action undone" }) }'
    : "";
  return `<Toaster ${props.join(" ")} />\n\ntoast.add(${options.slice(0, -2)}${action}\n});`;
};
