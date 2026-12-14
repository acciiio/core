export const statusClasses = {
  success: "border-success-border bg-success text-success-foreground",
  warning: "border-warning-border bg-warning text-warning-foreground",
  info: "border-info-border bg-info text-info-foreground",
  destructive:
    "border-destructive/30 bg-destructive/5 text-[color-mix(in_oklch,var(--destructive)_80%,var(--foreground)_20%)]",
};

export type Status = keyof typeof statusClasses;
