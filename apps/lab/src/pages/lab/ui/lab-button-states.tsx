import { Button } from "@acciiio/ui/button";

export const LabButtonStates = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>

      <Button loading>Saving</Button>
    </div>
  );
};
