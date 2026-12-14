import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";
import { cn } from "cn";

import { STATUS_ICON_OPTIONS, VEHICLE_GROUPS } from "../config/lab-custom-options";

export const LabSelectCustomOptions = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="select-custom-status">Status icons</FieldLabel>
        <Select
          id="select-custom-status"
          options={STATUS_ICON_OPTIONS}
          renderOption={(option) => (
            <>
              <option.icon
                className={cn("text-muted-foreground", option.isNegative && "text-destructive")}
              />
              {option.label}
            </>
          )}
          renderValue={(option) => (
            <>
              <option.icon
                className={cn("text-muted-foreground", option.isNegative && "text-destructive")}
              />
              {option.label}
            </>
          )}
        />
        <FieldDescription>Use renderValue to include the selected status icon.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="select-custom-vehicle">Groups</FieldLabel>
        <Select
          id="select-custom-vehicle"
          options={VEHICLE_GROUPS}
          placeholder="Select a vehicle type"
        />
        <FieldDescription>Vehicle types are grouped by size.</FieldDescription>
      </Field>
    </div>
  );
};
