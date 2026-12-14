import { Button } from "@acciiio/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@acciiio/ui/tooltip";
import { PencilIcon, PrinterIcon, RefreshCwIcon, SettingsIcon } from "lucide-react";

export const LabButtonIconOnly = () => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="icon-xs" aria-label="Edit">
        <PencilIcon />
      </Button>
      <Button variant="outline" size="icon-sm" aria-label="Refresh">
        <RefreshCwIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Print">
        <PrinterIcon />
      </Button>
      <Button variant="outline" size="icon-lg" aria-label="Settings">
        <SettingsIcon />
      </Button>

      {/* A tooltip tells sighted users what an icon-only button does */}
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="ghost" size="icon" aria-label="Print shipping label" />}
        >
          <PrinterIcon />
        </TooltipTrigger>
        <TooltipContent>Print shipping label</TooltipContent>
      </Tooltip>
    </div>
  );
};
