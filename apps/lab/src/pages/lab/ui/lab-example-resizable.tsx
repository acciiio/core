"use client";

import { Resizable, ResizableHandle, ResizablePanel } from "@acciiio/ui/resizable";

export const LabExampleResizable = () => {
  return (
    <div className="h-36 overflow-hidden rounded-xl border">
      <Resizable>
        <ResizablePanel minSize="20%" defaultSize="35%">
          <div className="grid h-full place-items-center bg-muted">Files</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel minSize="25%">
          <div className="grid h-full place-items-center">Preview</div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
};
