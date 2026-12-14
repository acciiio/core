import { Button } from "@acciiio/ui/button";

export const LabButtonVariants = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Save</Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost">Show more</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Details</Button>
    </div>
  );
};
