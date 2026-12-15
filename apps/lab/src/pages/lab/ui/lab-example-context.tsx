"use client";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@acciiio/ui/context-menu";
import { toast } from "@acciiio/ui/toast";

export const LabExampleContext = () => {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="rounded-xl border border-dashed p-8 text-center">
        Project brief
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => toast.add({ title: "Renamed" })}>Rename</ContextMenuItem>
        <ContextMenuItem onClick={() => toast.add({ title: "Duplicated" })}>
          Duplicate
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};
