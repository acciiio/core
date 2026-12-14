import { Button } from "@acciiio/ui/button";
import { DialogContent, DialogDescription, DialogTitle } from "@acciiio/ui/dialog";
import { openModal } from "@acciiio/ui/modal";
import { toast } from "@acciiio/ui/toast";
import { TruckIcon } from "lucide-react";

type Vehicle = "1-ton" | "5-ton" | "11-ton";

const VEHICLES: Vehicle[] = ["1-ton", "5-ton", "11-ton"];

export const LabModalCustom = () => {
  const handleOpen = async () => {
    // No ModalLayout: the content is drawn from scratch with the dialog parts.
    const vehicle = await openModal<Vehicle>(({ close }) => (
      <DialogContent position="bottom-center" showCloseButton={false} className="sm:max-w-sm">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <TruckIcon />
          </span>
          <DialogTitle>Select a vehicle</DialogTitle>
          <DialogDescription>The dialog closes when you select a vehicle.</DialogDescription>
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
      toast.add({ title: `Selected the ${vehicle} truck`, type: "success" });
    }
  };

  return (
    <div>
      <Button variant="outline" onClick={handleOpen}>
        Select a vehicle
      </Button>
    </div>
  );
};
