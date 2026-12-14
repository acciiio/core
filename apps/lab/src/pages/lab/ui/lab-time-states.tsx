import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { TimeInput, TimeRangeInput } from "@acciiio/ui/time-input";

export const LabTimeStates = () => {
  return (
    <div className="grid gap-6 @2xl/examples:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="time-default">시간</FieldLabel>
        <TimeInput id="time-default" />
        <FieldDescription>1430이나 14.30을 입력하면 14:30으로 바뀝니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="time-range-default">시간 범위</FieldLabel>
        <TimeRangeInput id="time-range-default" />
        <FieldDescription>시작과 종료 시각을 따로 선택합니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="time-filled">기본값</FieldLabel>
        <TimeInput id="time-filled" defaultValue="14:30" />
      </Field>
      <Field>
        <FieldLabel htmlFor="time-step">30분 간격</FieldLabel>
        <TimeInput id="time-step" step={30} defaultValue="09:00" />
        <FieldDescription>
          step을 30으로 설정하면 매시 정각과 30분만 선택할 수 있습니다.
        </FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="time-invalid">오류</FieldLabel>
        <TimeInput id="time-invalid" defaultValue="25:00" aria-invalid />
        <FieldError>00:00부터 23:59까지 입력하세요.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="time-range-filled">시간 범위 기본값</FieldLabel>
        <TimeRangeInput id="time-range-filled" defaultValue={{ from: "09:00", to: "18:00" }} />
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="time-disabled">비활성화</FieldLabel>
        <TimeInput id="time-disabled" defaultValue="14:30" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="time-range-readonly">읽기 전용</FieldLabel>
        <TimeRangeInput
          id="time-range-readonly"
          defaultValue={{ from: "22:00", to: "06:00" }}
          readOnly
        />
      </Field>
    </div>
  );
};
