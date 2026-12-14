import { Button } from "@acciiio/ui/button";
import { DialogContent, DialogDescription, DialogTitle } from "@acciiio/ui/dialog";
import { openModal } from "@acciiio/ui/modal";
import { toast } from "@acciiio/ui/sonner";
import { TruckIcon } from "lucide-react";

type Vehicle = "1톤" | "5톤" | "11톤";

const VEHICLES: Vehicle[] = ["1톤", "5톤", "11톤"];

export const LabModalCustom = () => {
  const handleOpen = async () => {
    // No ModalLayout: the content is drawn from scratch with the dialog parts.
    const vehicle = await openModal<Vehicle>(({ close }) => (
      <DialogContent position="bottom-center" showCloseButton={false} className="sm:max-w-sm">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <TruckIcon />
          </span>
          <DialogTitle>차량 선택</DialogTitle>
          <DialogDescription>차량을 선택하면 창이 닫힙니다.</DialogDescription>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {VEHICLES.map((item) => (
            <Button key={item} variant="outline" className="h-16" onClick={() => close(item)}>
              {item}
            </Button>
          ))}
        </div>
      </DialogContent>
    ));
    if (vehicle) {
      toast.success(`${vehicle} 차량을 골랐습니다`);
    }
  };

  return (
    <div>
      <Button variant="outline" onClick={handleOpen}>
        차량 선택
      </Button>
    </div>
  );
};
