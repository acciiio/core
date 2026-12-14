import { Button } from "@acciiio/ui/button";
import { createToastManager, Toaster, toast } from "@acciiio/ui/toast";
import type { ReactNode } from "react";

import { wait } from "../lib/wait";

const bottomLeft = createToastManager();

const handleUndo = () => {
  const id = toast.add({
    title: "Deleted 3 orders",
    actionProps: {
      children: "Undo",
      onClick: () => {
        toast.close(id);
        toast.add({ type: "success", title: "Restored 3 orders" });
      },
    },
  });
};

const handleSave = (shouldFail: boolean) => {
  // The manager displays the error and passes the rejection back to its caller.
  toast
    .promise(wait(1500, shouldFail), {
      loading: { title: "Saving…" },
      success: { title: "Saved" },
      error: { title: "Save failed" },
    })
    .catch(() => {});
};

const handleUpload = () => {
  const id = toast.add({ type: "loading", title: "Uploading files… (1/3)" });
  setTimeout(() => toast.update(id, { title: "Uploading files… (2/3)" }), 700);
  setTimeout(() => toast.update(id, { type: "success", title: "Uploaded 3 files" }), 1400);
};

const handlePersistentError = () => {
  toast.add({
    type: "error",
    title: "Unable to connect to the server",
    description: "Try again in a moment.",
    timeout: 0,
  });
};

const handleSameId = () => {
  toast.add({
    type: "info",
    title: `New dispatch request (${new Date().toLocaleTimeString("en-US")})`,
    id: "dispatch",
  });
};

const handleCustom = () => {
  const id = toast.add({
    title: "Minsu Kim accepted the dispatch",
    description: (
      <>
        Seoul → Busan · <strong>5-ton wing van</strong>
      </>
    ),
    actionProps: { children: "OK", onClick: () => toast.close(id) },
  });
};

const handlePosition = () => {
  bottomLeft.add({ title: "This notification appears at the bottom left" });
};

export const LabToastRecipes = () => {
  return (
    <div className="grid gap-x-6 gap-y-4 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Toaster toastManager={bottomLeft} position="bottom-left" />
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
        description="Use actionProps to add a confirmation button."
      >
        <Button variant="outline" onClick={handleCustom}>
          Dispatch acceptance notification
        </Button>
      </Recipe>
      <Recipe title="Change position" description="Use a separate manager for a second position.">
        <Button variant="outline" onClick={handlePosition}>
          Bottom left
        </Button>
      </Recipe>
      <Recipe
        title="Dismiss all"
        description="Use toast.close(id) to close a specific notification."
      >
        <Button
          variant="outline"
          onClick={() => {
            toast.close();
            bottomLeft.close();
          }}
        >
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
