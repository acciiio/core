import { CopyButton } from "@acciiio/ui/copy-button";
import { ChevronDownIcon, CodeXmlIcon } from "lucide-react";
import type { ReactNode } from "react";

import { readFile } from "node:fs/promises";
import { join } from "node:path";

interface LabCodeExampleProps {
  /** The example's own file in `pages/lab/ui`; its source is read on the server, so the code shown is the code that runs. */
  file: string;
  children: ReactNode;
}

export const LabCodeExample = async ({ file, children }: LabCodeExampleProps) => {
  if (!/^lab-[a-z0-9-]+\.tsx$/.test(file)) {
    throw new Error("Invalid Lab example filename");
  }
  const code = await readFile(join(process.cwd(), "src/pages/lab/ui", file), "utf8");

  return (
    <>
      {children}
      <details className="group/code mt-4 border-t">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 pt-3 text-xs font-medium text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
          <CodeXmlIcon className="size-4" />
          Example code
          <ChevronDownIcon className="size-3.5 group-open/code:rotate-180" />
        </summary>
        <div className="relative mt-3">
          <CopyButton label="Copy code" value={code} className="absolute top-2 right-2" />
          <pre className="max-h-96 overflow-auto rounded-md bg-muted p-4 pr-12 text-xs">{code}</pre>
        </div>
      </details>
    </>
  );
};
