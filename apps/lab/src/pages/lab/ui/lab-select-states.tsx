import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";

import { STATUS_OPTIONS } from "../config/lab-select-options";

export const LabSelectStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="select-state-default">기본</FieldLabel>
        <Select id="select-state-default" options={STATUS_OPTIONS} />
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-description">운송 상태</FieldLabel>
        <Select id="select-state-description" options={STATUS_OPTIONS} placeholder="상태 선택" />
        <FieldDescription>주문의 현재 상태입니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-required" required>
          필수
        </FieldLabel>
        <Select id="select-state-required" options={STATUS_OPTIONS} aria-required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="select-state-invalid">오류</FieldLabel>
        <Select id="select-state-invalid" options={STATUS_OPTIONS} aria-invalid />
        <FieldError>상태를 선택하세요.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-clear">지우기</FieldLabel>
        <Select id="select-state-clear" options={STATUS_OPTIONS} defaultValue="received" />
        <FieldDescription>Backspace나 Delete로도 지울 수 있습니다.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="select-state-disabled">비활성화</FieldLabel>
        <Select
          id="select-state-disabled"
          options={STATUS_OPTIONS}
          defaultValue="received"
          disabled
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-option-disabled">선택 불가 항목</FieldLabel>
        <Select id="select-state-option-disabled" options={STATUS_OPTIONS} />
        <FieldDescription>‘취소’는 선택할 수 없습니다.</FieldDescription>
      </Field>
    </div>
  );
};
