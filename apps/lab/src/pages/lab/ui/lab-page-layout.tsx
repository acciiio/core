import { LayoutGridIcon } from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";

import type { LabSectionProps } from "./lab-section";
import { LabSectionNav } from "./lab-section-nav";

interface LabPageLayoutProps {
  title: string;
  description: string;
  children: ReactElement<LabSectionProps>[];
}

export const LabPageLayout = ({ title, description, children }: LabPageLayoutProps) => {
  const sections = children.map(({ props }) => ({ id: props.id, title: props.title }));
  return (
    <div className="@container mx-auto w-full max-w-6xl pt-3 pb-16 sm:px-3 lg:px-6 lg:pt-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight @lg:text-3xl">{title}</h1>
        {title !== "Lab" && (
          <Link
            href="/lab"
            aria-label="All components"
            className="flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-muted"
          >
            <LayoutGridIcon className="size-3.5" />
            <span className="hidden @sm:inline">All components</span>
          </Link>
        )}
      </div>
      <p className="max-w-3xl text-sm leading-relaxed break-keep text-muted-foreground">
        {description}
      </p>
      <LabSectionNav sections={sections} />
      <div className="flex flex-col gap-10 pt-7">{children}</div>
    </div>
  );
};
