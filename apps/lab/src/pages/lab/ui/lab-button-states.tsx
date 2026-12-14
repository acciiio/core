import { Button } from "@acciiio/ui/button";
import { Spinner } from "@acciiio/ui/spinner";

export const LabButtonStates = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>

      {/* Loading: a spinner, disabled so it cannot be pressed twice, aria-busy for screen readers */}
      <Button disabled aria-busy>
        <Spinner data-icon="inline-start" />
        Saving
      </Button>
    </div>
  );
};
