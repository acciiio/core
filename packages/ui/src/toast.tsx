"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { cn } from "cn";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

import { Button } from "./button.js";

// Ours: one app-wide manager and optional isolated managers for previews.
interface ToastData {
  className?: string;
  closeButton?: boolean;
  cancelLabel?: string;
  dismissible?: boolean;
}
export const createToastManager = ToastPrimitive.createToastManager;
export const useToastManager = ToastPrimitive.useToastManager;
export const toast = createToastManager<ToastData>();
export const ToastProvider = ToastPrimitive.Provider;

type ToastPortalProps = ToastPrimitive.Portal.Props;
export const ToastPortal = ({ ...props }: ToastPortalProps) => {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
};

type ToastViewportProps = ToastPrimitive.Viewport.Props;
export const ToastViewport = ({ className, ...props }: ToastViewportProps) => {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:w-full",
        className,
      )}
      {...props}
    />
  );
};

type ToastProps = ToastPrimitive.Root.Props;
export const Toast = ({ className, ...props }: ToastProps) => {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "pointer-events-auto absolute inset-x-0 z-[calc(1000-var(--toast-index))] w-full rounded-xl border bg-popover text-popover-foreground shadow-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-ring",
        "h-(--toast-frontmost-height) [transform:translateY(calc(var(--direction,-1)*var(--offset)))_scale(var(--scale))] [--offset:calc(var(--toast-index)*0.75rem)] [--scale:max(0.7,calc(1-var(--toast-index)*0.05))]",
        "data-expanded:h-(--toast-height) data-expanded:[--offset:calc(var(--toast-offset-y)+var(--toast-index)*var(--gap,12px))] data-expanded:[--scale:1]",
        "data-ending-style:opacity-0 data-limited:pointer-events-none data-limited:opacity-0 data-starting-style:opacity-0 data-swiping:transition-none motion-safe:transition-[transform,opacity,height]",
        className,
      )}
      {...props}
    />
  );
};

type ToastContentProps = ToastPrimitive.Content.Props;
export const ToastContent = ({ className, ...props }: ToastContentProps) => {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 data-expanded:opacity-100",
        className,
      )}
      {...props}
    />
  );
};

type ToastTitleProps = ToastPrimitive.Title.Props;
export const ToastTitle = ({ className, ...props }: ToastTitleProps) => {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-sm font-medium wrap-anywhere", className)}
      {...props}
    />
  );
};

type ToastDescriptionProps = ToastPrimitive.Description.Props;
export const ToastDescription = ({ className, ...props }: ToastDescriptionProps) => {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-sm wrap-anywhere text-muted-foreground", className)}
      {...props}
    />
  );
};

type ToastActionProps = ToastPrimitive.Action.Props;
export const ToastAction = ({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}: ToastActionProps) => {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
};

type ToastCloseProps = ToastPrimitive.Close.Props;
export const ToastClose = ({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: ToastCloseProps) => {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(
        "relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground",
        className,
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  );
};

const icons: Record<string, typeof InfoIcon> = {
  success: CircleCheckIcon,
  info: InfoIcon,
  warning: TriangleAlertIcon,
  error: OctagonXIcon,
  loading: Loader2Icon,
};

export type ToasterProps = ToastPrimitive.Provider.Props & {
  position?: `${"top" | "bottom"}-${"left" | "center" | "right"}`;
  gap?: number;
  expand?: boolean;
};

interface ToastListProps {
  top: boolean;
  expand?: boolean;
}

const ToastList = ({ top, expand }: ToastListProps) => {
  const { toasts } = useToastManager<ToastData>();
  return toasts.map((item) => {
    const Icon = item.type && Object.hasOwn(icons, item.type) ? icons[item.type] : null;
    return (
      <Toast
        key={item.id}
        toast={item}
        swipeDirection={
          item.data?.dismissible === false ? [] : ["left", "right", top ? "up" : "down"]
        }
        className={cn(
          top ? "top-0 origin-top" : "bottom-0 origin-bottom",
          expand &&
            "h-(--toast-height) [--offset:calc(var(--toast-offset-y)+var(--toast-index)*var(--gap,12px))] [--scale:1]",
          item.data?.className,
        )}
      >
        <ToastContent className={expand ? "data-behind:opacity-100" : undefined}>
          {Icon && (
            <Icon
              aria-hidden
              data-slot="toast-icon"
              className={cn(
                "size-4 shrink-0",
                item.type === "loading" && "animate-spin",
                item.type === "error" && "text-destructive",
              )}
            />
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction />
          {item.data?.cancelLabel && (
            <ToastClose
              aria-label={item.data.cancelLabel}
              render={<Button size="sm" variant="outline" />}
            >
              {item.data.cancelLabel}
            </ToastClose>
          )}
          {item.data?.closeButton !== false && <ToastClose />}
        </ToastContent>
      </Toast>
    );
  });
};

export const Toaster = ({
  children,
  toastManager = toast,
  position = "bottom-right",
  gap = 12,
  expand,
  ...props
}: ToasterProps) => {
  const top = position.startsWith("top");
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport
          data-position={position}
          className={cn(
            top && "top-4 bottom-auto",
            position.endsWith("left") && "sm:right-auto sm:mx-0",
            position.endsWith("right") && "sm:left-auto sm:mx-0",
          )}
          style={{ "--direction": top ? 1 : -1, "--gap": `${gap}px` } as CSSProperties}
        >
          <ToastList top={top} expand={expand} />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
};
