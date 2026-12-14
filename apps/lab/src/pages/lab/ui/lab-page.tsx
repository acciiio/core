import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { LAB_GROUPS } from "@/shared/config";

import { LabPageLayout } from "./lab-page-layout";
import { LAB_PREVIEWS } from "./lab-previews";
import { LabSection } from "./lab-section";

export const LabPage = () => {
  return (
    <LabPageLayout title="Lab" description="Component examples">
      {LAB_GROUPS.map((group) => (
        <LabSection key={group.id} id={group.id} title={group.title} isGallery>
          <div
            className={
              group.items.length === 3
                ? "grid gap-4 @lg/lab:grid-cols-2 @lg/lab:*:last:col-span-2 @4xl/lab:grid-cols-3 @4xl/lab:*:last:col-span-1"
                : "grid gap-4 @lg/lab:grid-cols-2"
            }
          >
            {group.items.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs transition hover:border-foreground/30 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div
                  aria-hidden="true"
                  className="flex h-24 items-center justify-center gap-2 border-b bg-muted/50 bg-[radial-gradient(var(--border)_0.75px,transparent_0.75px)] bg-size-[12px_12px] text-xs select-none"
                >
                  {LAB_PREVIEWS[item.to]}
                </div>
                <div className="flex items-start justify-between gap-3 p-4">
                  <div>
                    <h3 className="font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1 text-sm break-keep text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>
              </Link>
            ))}
          </div>
        </LabSection>
      ))}
    </LabPageLayout>
  );
};
