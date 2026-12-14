import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/toast";

export const LabToastTypes = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.add({ title: "Note added" })}>
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({ title: "Saved", type: "success", description: "Order ORD-2026-0142" })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.add({ title: "Assigned driver changed", type: "info" })}
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({ title: "The loading window closes in 30 minutes", type: "warning" })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Save failed",
            type: "error",
            description: "Check your network connection.",
          })
        }
      >
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.add({ title: "Loading…", type: "loading" })}>
        Loading
      </Button>
    </div>
  );
};
