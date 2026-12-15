import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { InboxIcon } from "lucide-react";

type EmptyRootProps = React.ComponentProps<"div">;
export const EmptyRoot = ({ className, ...props }: EmptyRootProps) => {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center text-balance",
        className,
      )}
      {...props}
    />
  );
};

type EmptyHeaderProps = React.ComponentProps<"div">;
export const EmptyHeader = ({ className, ...props }: EmptyHeaderProps) => {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-2", className)}
      {...props}
    />
  );
};

const emptyMediaVariants = cva(
  "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type EmptyMediaProps = React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>;
export const EmptyMedia = ({ className, variant = "default", ...props }: EmptyMediaProps) => {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  );
};

type EmptyTitleProps = React.ComponentProps<"div">;
export const EmptyTitle = ({ className, ...props }: EmptyTitleProps) => {
  return (
    <div
      data-slot="empty-title"
      className={cn("font-heading text-base font-medium tracking-tight", className)}
      {...props}
    />
  );
};

type EmptyDescriptionProps = React.ComponentProps<"div">;
export const EmptyDescription = ({ className, ...props }: EmptyDescriptionProps) => {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
};

type EmptyContentProps = React.ComponentProps<"div">;
export const EmptyContent = ({ className, ...props }: EmptyContentProps) => {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-wrap items-center justify-center gap-2 text-sm text-balance",
        className,
      )}
      {...props}
    />
  );
};

// Ours: keep the compact prop API for Result, ErrorState and existing consumers.
export interface EmptyProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

type EmptyViewProps = Omit<EmptyRootProps, "title"> & Partial<EmptyProps>;
export const Empty = ({
  title,
  description,
  icon = <InboxIcon />,
  children,
  ...props
}: EmptyViewProps) => (
  <EmptyRoot {...props}>
    {title === undefined ? (
      children
    ) : (
      <>
        <EmptyHeader>
          {icon && (
            <EmptyMedia aria-hidden variant="icon">
              {icon}
            </EmptyMedia>
          )}
          <EmptyTitle>{title}</EmptyTitle>
          {description && <EmptyDescription>{description}</EmptyDescription>}
        </EmptyHeader>
        {children && <EmptyContent>{children}</EmptyContent>}
      </>
    )}
  </EmptyRoot>
);
