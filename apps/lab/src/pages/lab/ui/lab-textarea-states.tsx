import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { Textarea } from "@acciiio/ui/textarea";

export const LabTextareaStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="ta-default">기본</FieldLabel>
        <Textarea id="ta-default" placeholder="내용을 입력하세요" />
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-description">배송 요청 사항</FieldLabel>
        <Textarea id="ta-description" placeholder="예) 문 앞에 놓아 주세요" />
        <FieldDescription>배송 기사에게 전달됩니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-required" required>
          필수
        </FieldLabel>
        <Textarea id="ta-required" aria-required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="ta-invalid">오류</FieldLabel>
        <Textarea id="ta-invalid" defaultValue="짧음" aria-invalid />
        <FieldError>10자 이상 입력하세요.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ta-disabled">비활성화</FieldLabel>
        <Textarea id="ta-disabled" defaultValue="수정 불가" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-readonly">읽기 전용</FieldLabel>
        <Textarea
          id="ta-readonly"
          defaultValue={"문 앞에 놓아 주세요.\n벨은 누르지 말아 주세요."}
          readOnly
        />
      </Field>
    </div>
  );
};
