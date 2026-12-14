import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Textarea } from "@acciiio/ui/textarea";

const LONG_TEXT = Array.from({ length: 12 }, (_, index) => `${index + 1}번째 줄`).join("\n");

export const LabTextareaSizing = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="ta-size-auto">자동 높이 (기본)</FieldLabel>
        <Textarea id="ta-size-auto" placeholder="여러 줄을 입력해 보세요" />
        <FieldDescription>입력한 줄 수에 따라 높이가 달라집니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-size-max">최대 높이</FieldLabel>
        <Textarea id="ta-size-max" defaultValue={LONG_TEXT} className="max-h-40" />
        <FieldDescription>최대 높이를 넘으면 스크롤됩니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-size-fixed">고정 높이</FieldLabel>
        <Textarea
          id="ta-size-fixed"
          defaultValue={LONG_TEXT}
          rows={4}
          className="field-sizing-fixed resize-none"
        />
        <FieldDescription>내용이 길어져도 네 줄 높이를 유지합니다.</FieldDescription>
      </Field>
    </div>
  );
};
