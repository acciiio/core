import { Checkbox } from "@acciiio/ui/checkbox";
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";

export const LabCheckboxSingle = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field orientation="horizontal">
        <Checkbox id="cb-default" />
        <FieldLabel htmlFor="cb-default">선택 안 함</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-checked" defaultChecked />
        <FieldLabel htmlFor="cb-checked">선택됨</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-description" />
        <FieldContent>
          <FieldLabel htmlFor="cb-description">기본 배송지로 저장</FieldLabel>
          <FieldDescription>다음 주문부터 이 주소를 사용합니다.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-invalid>
        <Checkbox id="cb-invalid" aria-invalid />
        <FieldContent>
          <FieldLabel htmlFor="cb-invalid">오류</FieldLabel>
          <FieldError>약관에 동의해야 합니다.</FieldError>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="cb-disabled" disabled />
        <FieldLabel htmlFor="cb-disabled">비활성화</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="cb-disabled-checked" defaultChecked disabled />
        <FieldLabel htmlFor="cb-disabled-checked">비활성화 (선택됨)</FieldLabel>
      </Field>
    </div>
  );
};
