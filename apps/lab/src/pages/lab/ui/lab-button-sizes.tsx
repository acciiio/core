import { Button } from "@acciiio/ui/button";

export const LabButtonSizes = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">아주 작게 (xs)</Button>
      <Button size="sm">작게 (sm)</Button>
      <Button>기본</Button>
      <Button size="lg">크게 (lg)</Button>
    </div>
  );
};
