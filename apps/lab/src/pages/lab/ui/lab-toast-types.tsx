import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";

export const LabToastTypes = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast("Note added")}>
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success("Saved", { description: "Order ORD-2026-0142" })}
      >
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info("Assigned driver changed")}>
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.warning("The loading window closes in 30 minutes")}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("Save failed", { description: "Check your network connection." })
        }
      >
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.loading("Loading…", { duration: 2000 })}>
        Loading
      </Button>
    </div>
  );
};
