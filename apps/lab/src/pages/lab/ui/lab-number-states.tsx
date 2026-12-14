import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { NumberInput } from "@acciiio/ui/number-input";

export const LabNumberStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="num-default">기본</FieldLabel>
        <NumberInput id="num-default" placeholder="숫자 입력" />
        <FieldDescription>↑↓로 1씩, Shift와 함께 누르면 10씩 바뀝니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="num-suffix">무게 단위</FieldLabel>
        <NumberInput id="num-suffix" suffix="kg" defaultValue={1250} />
      </Field>
      <Field>
        <FieldLabel htmlFor="num-prefix">통화 기호</FieldLabel>
        <NumberInput id="num-prefix" prefix="₩" defaultValue={35000} />
      </Field>
      <Field>
        <FieldLabel htmlFor="num-stepper">증감 버튼</FieldLabel>
        <NumberInput id="num-stepper" showStepper min={0} max={10} defaultValue={1} suffix="개" />
        <FieldDescription>0부터 10까지 조절할 수 있습니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="num-unformatted">연도</FieldLabel>
        <NumberInput id="num-unformatted" formatted={false} defaultValue={2026} suffix="년" />
        <FieldDescription>formatted를 끄면 천 단위 쉼표가 사라집니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="num-decimal">소수</FieldLabel>
        <NumberInput
          id="num-decimal"
          format={{ minimumFractionDigits: 1, maximumFractionDigits: 2 }}
          step={0.1}
          defaultValue={36.5}
          suffix="℃"
        />
        <FieldDescription>소수점 아래 1~2자리를 표시합니다.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="num-invalid">오류</FieldLabel>
        <NumberInput id="num-invalid" defaultValue={0} suffix="개" aria-invalid />
        <FieldError>1 이상이어야 합니다.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="num-disabled">비활성화</FieldLabel>
        <NumberInput id="num-disabled" defaultValue={500} suffix="kg" showStepper disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="num-readonly">읽기 전용</FieldLabel>
        <NumberInput id="num-readonly" defaultValue={1234567} prefix="₩" readOnly />
      </Field>
    </div>
  );
};
