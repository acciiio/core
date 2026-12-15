import { cn } from "cn";

import { Spinner } from "./spinner.js";

interface LoadingOverlayProps {
  loading: boolean;
  label?: string;
  children: React.ReactNode;
  className?: string;
}

export const LoadingOverlay = ({
  loading,
  label = "Loading",
  children,
  className,
}: LoadingOverlayProps) => (
  <div className={cn("relative", className)} data-slot="loading-overlay">
    <div inert={loading} aria-busy={loading}>
      {children}
    </div>
    {loading && (
      <div
        role="status"
        className="absolute inset-0 z-10 flex items-center justify-center gap-2 rounded-[inherit] bg-background/80 text-sm backdrop-blur-xs"
      >
        <Spinner aria-hidden />
        {label}
      </div>
    )}
  </div>
);
