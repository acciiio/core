import { Button } from "@acciiio/ui/button";
import { ChevronRightIcon, DownloadIcon, PlusIcon, TrashIcon } from "lucide-react";

export const LabButtonContent = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Text only */}
      <Button>저장</Button>

      {/* Icon + text: data-icon trims the padding on the icon's side */}
      <Button>
        <PlusIcon data-icon="inline-start" />
        주문 추가
      </Button>

      {/* Text + icon */}
      <Button variant="outline">
        다음
        <ChevronRightIcon data-icon="inline-end" />
      </Button>

      {/* Icon only: an icon size, and aria-label for screen readers */}
      <Button variant="outline" size="icon" aria-label="내려받기">
        <DownloadIcon />
      </Button>
      <Button variant="destructive" size="icon" aria-label="삭제">
        <TrashIcon />
      </Button>
    </div>
  );
};
