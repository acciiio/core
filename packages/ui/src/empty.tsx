import { cn } from "cn";
import { InboxIcon } from "lucide-react";

export interface EmptyProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Empty = ({
  title,
  description,
  icon = <InboxIcon />,
  children,
  className,
}: EmptyProps) => (
  <div
    data-slot="empty"
    className={cn(
      "flex flex-col items-center gap-2 rounded-xl border border-dashed p-6 text-center",
      className,
    )}
  >
    {icon && (
      <div aria-hidden className="mb-1 rounded-xl bg-muted p-3 [&_svg]:size-6">
        {icon}
      </div>
    )}
    <div className="font-semibold">{title}</div>
    {description && <div className="max-w-sm text-sm text-muted-foreground">{description}</div>}
    {children && <div className="mt-2 flex flex-wrap justify-center gap-2">{children}</div>}
  </div>
);
