import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";
import type { ReactNode } from "react";

import { wait } from "../lib/wait";

const handleUndo = () => {
  toast("Deleted 3 orders", {
    action: { label: "Undo", onClick: () => toast.success("Restored 3 orders") },
  });
};

const handleSave = (shouldFail: boolean) => {
  toast.promise(wait(1500, shouldFail), {
    loading: "Saving…",
    success: "Saved",
    error: "Save failed",
  });
};

const handleUpload = () => {
  const id = toast.loading("Uploading files… (1/3)");
  setTimeout(() => toast.loading("Uploading files… (2/3)", { id }), 700);
  setTimeout(() => toast.success("Uploaded 3 files", { id }), 1400);
};

const handlePersistentError = () => {
  toast.error("Unable to connect to the server", {
    description: "Try again in a moment.",
    duration: Number.POSITIVE_INFINITY,
    closeButton: true,
  });
};

// The same id updates one toast instead of stacking a new one on every click.
const handleSameId = () => {
  toast.info(`New dispatch request (${new Date().toLocaleTimeString("en-US")})`, {
    id: "dispatch",
  });
};

const handleCustom = () => {
  toast.custom((id) => (
    <div className="flex w-[356px] items-start gap-3 rounded-md border bg-popover p-4 text-sm text-popover-foreground shadow-md">
      <div className="flex flex-1 flex-col gap-1">
        <span className="font-medium">Minsu Kim accepted the dispatch</span>
        <span className="text-muted-foreground">Seoul → Busan · 5-ton wing van</span>
      </div>
      <Button size="sm" variant="outline" onClick={() => toast.dismiss(id)}>
        OK
      </Button>
    </div>
  ));
};

const handlePosition = () => {
  toast("This notification appears at the bottom left", { position: "bottom-left" });
};

export const LabToastRecipes = () => {
  return (
    <div className="grid gap-x-6 gap-y-4 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Recipe title="Undo" description="Restore deleted orders from the notification.">
        <Button variant="outline" onClick={handleUndo}>
          Delete order
        </Button>
      </Recipe>
      <Recipe title="Save result" description="The notification updates when the save finishes.">
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleSave(false)}>
            Success
          </Button>
          <Button variant="outline" onClick={() => handleSave(true)}>
            Failure
          </Button>
        </div>
      </Recipe>
      <Recipe title="Upload progress" description="The count updates after each upload.">
        <Button variant="outline" onClick={handleUpload}>
          Upload files
        </Button>
      </Recipe>
      <Recipe title="Persistent error" description="The notification stays open until dismissed.">
        <Button variant="outline" onClick={handlePersistentError}>
          Connection failed
        </Button>
      </Recipe>
      <Recipe
        title="Prevent duplicates"
        description="Reuse the same id to update an existing notification."
      >
        <Button variant="outline" onClick={handleSameId}>
          Dispatch request notification
        </Button>
      </Recipe>
      <Recipe
        title="Custom notification"
        description="Use toast.custom to add a confirmation button."
      >
        <Button variant="outline" onClick={handleCustom}>
          Dispatch acceptance notification
        </Button>
      </Recipe>
      <Recipe
        title="Change position"
        description="Override the position for this notification only."
      >
        <Button variant="outline" onClick={handlePosition}>
          Bottom left
        </Button>
      </Recipe>
      <Recipe
        title="Dismiss all"
        description="Use toast.dismiss(id) to close a specific notification."
      >
        <Button variant="outline" onClick={() => toast.dismiss()}>
          Dismiss all
        </Button>
      </Recipe>
    </div>
  );
};

interface RecipeProps {
  title: string;
  description: string;
  children: ReactNode;
}

const Recipe = ({ title, description, children }: RecipeProps) => {
  return (
    <div className="flex flex-col gap-2 rounded-md border p-4">
      <span className="text-sm font-medium">{title}</span>
      <span className="text-xs text-muted-foreground">{description}</span>
      <div className="mt-auto pt-2">{children}</div>
    </div>
  );
};
