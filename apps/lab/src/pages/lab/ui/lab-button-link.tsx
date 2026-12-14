import { Button } from "@acciiio/ui/button";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import Link from "next/link";

export const LabButtonLink = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Looks like a button, navigates like a link: render + nativeButton={false} */}
      <Button variant="outline" nativeButton={false} render={<Link href="/lab" />}>
        <ArrowLeftIcon data-icon="inline-start" />
        Back to Lab
      </Button>
      <Button
        variant="link"
        nativeButton={false}
        render={<a href="https://ui.shadcn.com" target="_blank" rel="noreferrer" />}
      >
        shadcn/ui docs
        <ExternalLinkIcon data-icon="inline-end" />
      </Button>
    </div>
  );
};
