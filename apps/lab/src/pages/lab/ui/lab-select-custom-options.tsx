import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";
import { cn } from "cn";

import { STATUS_ICON_OPTIONS, VEHICLE_GROUPS } from "../config/lab-custom-options";

export const LabSelectCustomOptions = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="select-custom-status">상태 아이콘</FieldLabel>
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
        <FieldDescription>renderValue로 선택한 상태의 아이콘도 표시합니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="select-custom-vehicle">그룹</FieldLabel>
        <Select id="select-custom-vehicle" options={VEHICLE_GROUPS} placeholder="차종 선택" />
        <FieldDescription>차량 크기별로 차종을 묶었습니다.</FieldDescription>
      </Field>
    </div>
  );
};
