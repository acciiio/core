import { Button } from "@acciiio/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@acciiio/ui/tooltip";
import { PencilIcon, PrinterIcon, RefreshCwIcon, SettingsIcon } from "lucide-react";

export const LabButtonIconOnly = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="icon-xs" aria-label="수정">
        <PencilIcon />
      </Button>
      <Button variant="outline" size="icon-sm" aria-label="새로고침">
        <RefreshCwIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="인쇄">
        <PrinterIcon />
      </Button>
      <Button variant="outline" size="icon-lg" aria-label="설정">
        <SettingsIcon />
      </Button>

      {/* A tooltip tells sighted users what an icon-only button does */}
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="운송장 인쇄" />}>
          <PrinterIcon />
        </TooltipTrigger>
        <TooltipContent>운송장 인쇄</TooltipContent>
      </Tooltip>
    </div>
  );
};
