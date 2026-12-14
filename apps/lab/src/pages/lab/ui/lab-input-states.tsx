import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";

export const LabInputStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="state-default">기본</FieldLabel>
        <Input id="state-default" placeholder="내용을 입력하세요" />
      </Field>
      <Field>
        <FieldLabel htmlFor="state-description">이름</FieldLabel>
        <Input id="state-description" placeholder="홍길동" />
        <FieldDescription>성을 포함해 입력하세요.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="state-required" required>
          필수
        </FieldLabel>
        <Input id="state-required" aria-required />
        <FieldDescription>aria-required는 필수 항목임을 스크린 리더에 알립니다.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="state-invalid">오류</FieldLabel>
        <Input id="state-invalid" defaultValue="user@" aria-invalid />
        <FieldError>이메일 주소를 확인하세요.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="state-disabled">비활성화</FieldLabel>
        <Input id="state-disabled" defaultValue="수정 불가" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="state-readonly">읽기 전용</FieldLabel>
        <Input id="state-readonly" defaultValue="복사할 수 있는 내용" readOnly />
      </Field>
    </div>
  );
};
