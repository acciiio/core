import { DateInput, DateRangeInput } from "@acciiio/ui/date-input";
import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";

export const LabDateStates = () => {
  return (
    <div className="grid gap-6 @2xl/examples:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="date-default">날짜</FieldLabel>
        <DateInput id="date-default" />
        <FieldDescription>
          20261016을 입력한 뒤 Tab을 누르면 2026-10-16으로 바뀝니다.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="date-range-default">기간</FieldLabel>
        <DateRangeInput id="date-range-default" />
        <FieldDescription>시작일과 종료일을 차례로 선택하세요.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="date-filled">기본값</FieldLabel>
        <DateInput id="date-filled" defaultValue="2026-10-16" />
      </Field>
      <Field>
        <FieldLabel htmlFor="date-range-filled">기간 기본값</FieldLabel>
        <DateRangeInput
          id="date-range-filled"
          defaultValue={{ from: "2026-10-01", to: "2026-10-31" }}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="date-invalid">오류</FieldLabel>
        <DateInput id="date-invalid" defaultValue="2026-02-30" aria-invalid />
        <FieldError>2월에는 30일이 없습니다.</FieldError>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="date-range-invalid">날짜 순서 오류</FieldLabel>
        <DateRangeInput
          id="date-range-invalid"
          defaultValue={{ from: "2026-10-31", to: "2026-10-01" }}
          aria-invalid
        />
        <FieldError>종료일이 시작일보다 빠릅니다.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="date-disabled">비활성화</FieldLabel>
        <DateInput id="date-disabled" defaultValue="2026-10-16" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="date-range-readonly">읽기 전용</FieldLabel>
        <DateRangeInput
          id="date-range-readonly"
          defaultValue={{ from: "2026-10-01", to: "2026-10-31" }}
          readOnly
        />
      </Field>
    </div>
  );
};
