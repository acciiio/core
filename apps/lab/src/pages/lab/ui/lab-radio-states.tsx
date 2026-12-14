import { FieldDescription, FieldError, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";

import { PAYMENT_OPTIONS, PERIOD_OPTIONS } from "../config/lab-radio-options";

export const LabRadioStates = () => {
  return (
    <div className="grid gap-8 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <FieldSet>
        <FieldLegend variant="label">기본값 있음</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} defaultValue="week" />
        <FieldDescription>같은 항목을 다시 눌러도 선택은 유지됩니다.</FieldDescription>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">미선택</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">선택 불가 항목</FieldLegend>
        <RadioGroup options={PAYMENT_OPTIONS} defaultValue="prepaid" />
      </FieldSet>
      <FieldSet data-invalid>
        <FieldLegend variant="label">오류</FieldLegend>
        <RadioGroup options={PAYMENT_OPTIONS} aria-invalid />
        <FieldError>결제 방식을 선택하세요.</FieldError>
      </FieldSet>
      <FieldSet data-disabled>
        <FieldLegend variant="label">비활성화</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} defaultValue="day" disabled />
      </FieldSet>
    </div>
  );
};
