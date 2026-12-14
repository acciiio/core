import { Button } from "@acciiio/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLabelSpacer,
  FieldMessage,
} from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import { cn } from "cn";
import { useState } from "react";

const DEMO_FIELDS = ["거래처", "담당자", "연락처", "주소"];
const ERROR_FIELD = "담당자";

export const LabInputLayout = () => {
  const [hasError, setHasError] = useState(false);
  const errorOf = (label: string) =>
    hasError && label === ERROR_FIELD ? { message: "필수 입력입니다." } : undefined;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setHasError((prev) => !prev)}>
          {hasError ? "오류 숨기기" : "오류 표시"}
        </Button>
        <span className="text-sm text-muted-foreground">{ERROR_FIELD} 칸에 오류가 표시됩니다.</span>
      </div>

      <div className="grid gap-6 @3xl/examples:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">기본 배치</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-lg border border-dashed p-4">
            {DEMO_FIELDS.map((label) => {
              const error = errorOf(label);
              return (
                <Field key={label} data-invalid={!!error}>
                  <FieldLabel htmlFor={`layout-default-${label}`}>{label}</FieldLabel>
                  <Input id={`layout-default-${label}`} aria-invalid={!!error} />
                  <FieldError errors={[error]} />
                </Field>
              );
            })}
          </div>
          <FieldDescription>오류 문구만큼 다음 줄이 밀립니다.</FieldDescription>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">한 줄 미리 확보 (FieldMessage)</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-lg border border-dashed p-4">
            {DEMO_FIELDS.map((label) => {
              const error = errorOf(label);
              return (
                <Field key={label} data-invalid={!!error}>
                  <FieldLabel htmlFor={`layout-reserved-${label}`}>{label}</FieldLabel>
                  <Input id={`layout-reserved-${label}`} aria-invalid={!!error} />
                  <FieldMessage errors={[error]} />
                </Field>
              );
            })}
          </div>
          <FieldDescription>오류가 표시돼도 다음 줄은 그대로입니다.</FieldDescription>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-medium">조회 버튼 정렬</h3>
          <FieldDescription>입력칸 아래에 도움말이 있으면 버튼 위치도 달라집니다.</FieldDescription>
        </div>
        <FilterRowDemo
          idPrefix="align-end"
          title="도움말 없음 · items-end"
          description="버튼과 입력칸의 아래쪽이 맞습니다."
          isAlignedEnd
        />
        <FilterRowDemo
          idPrefix="align-end-wrong"
          title="도움말 있음 · items-end"
          description="버튼이 도움말 높이만큼 내려갑니다."
          isAlignedEnd
          hasMessage
        />
        <FilterRowDemo
          idPrefix="align-spacer"
          title="도움말 있음 · FieldLabelSpacer"
          description="버튼 위에 라벨 자리를 비워 두면 입력칸과 정렬됩니다."
          hasMessage
          hasSpacer
        />
      </div>
    </div>
  );
};

interface FilterRowDemoProps {
  idPrefix: string;
  title: string;
  description: string;
  isAlignedEnd?: boolean;
  hasMessage?: boolean;
  hasSpacer?: boolean;
}

const FilterRowDemo = ({
  idPrefix,
  title,
  description,
  isAlignedEnd = false,
  hasMessage = false,
  hasSpacer = false,
}: FilterRowDemoProps) => {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted-foreground">{title}</span>
      <div
        className={cn(
          "grid gap-4 rounded-lg border border-dashed p-4 @xl/examples:grid-cols-[1fr_1fr_auto]",
          isAlignedEnd && "items-end",
        )}
      >
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-keyword`}>검색어</FieldLabel>
          <Input id={`${idPrefix}-keyword`} placeholder="거래처명 또는 코드" />
          {hasMessage && <FieldMessage description="두 글자 이상 입력하세요." />}
        </Field>
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-manager`}>담당자</FieldLabel>
          <Input id={`${idPrefix}-manager`} />
          {hasMessage && <FieldMessage />}
        </Field>
        <Field>
          {hasSpacer && <FieldLabelSpacer />}
          <Button>조회</Button>
        </Field>
      </div>
      <FieldDescription>{description}</FieldDescription>
    </div>
  );
};
