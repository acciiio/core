import type { ReactNode } from "react";

export interface LabSectionProps {
  id: string;
  title: string;
  description?: string;
  isGallery?: boolean;
  children: ReactNode;
}

export const LabSection = ({
  id,
  title,
  description,
  isGallery = false,
  children,
}: LabSectionProps) => {
  return (
    <section
      id={id}
      aria-labelledby={`heading-${id}`}
      className="@container/lab min-w-0 scroll-mt-32 @3xl:scroll-mt-18"
    >
      <h2 id={`heading-${id}`} className="mb-3 text-lg font-semibold tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="-mt-1.5 mb-4 text-sm leading-relaxed break-keep text-muted-foreground">
          {description}
        </p>
      )}
      {isGallery ? (
        children
      ) : (
        <div className="@container/examples min-w-0 rounded-xl border bg-card p-4 text-sm text-card-foreground shadow-xs @2xl/lab:p-6">
          {children}
        </div>
      )}
    </section>
  );
};
