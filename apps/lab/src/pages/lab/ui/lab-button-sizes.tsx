import { Button } from "@acciiio/ui/button";

export const LabButtonSizes = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">Extra small (xs)</Button>
      <Button size="sm">Small (sm)</Button>
      <Button>Default</Button>
      <Button size="lg">Large (lg)</Button>
    </div>
  );
};
