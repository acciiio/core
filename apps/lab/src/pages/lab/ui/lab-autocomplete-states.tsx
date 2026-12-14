import { Autocomplete } from "@acciiio/ui/autocomplete";
import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";

import { CITY_OPTIONS } from "../config/lab-autocomplete-options";

export const LabAutocompleteStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="ac-state-default">기본</FieldLabel>
        <Autocomplete id="ac-state-default" options={CITY_OPTIONS} />
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-description">지역 검색</FieldLabel>
        <Autocomplete
          id="ac-state-description"
          options={CITY_OPTIONS}
          placeholder="지역 선택"
          searchPlaceholder="지역명 검색"
        />
        <FieldDescription>시·도 이름으로 검색하세요.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-required" required>
          필수
        </FieldLabel>
        <Autocomplete id="ac-state-required" options={CITY_OPTIONS} aria-required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="ac-state-invalid">오류</FieldLabel>
        <Autocomplete id="ac-state-invalid" options={CITY_OPTIONS} aria-invalid />
        <FieldError>지역을 선택하세요.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-clear">지우기</FieldLabel>
        <Autocomplete id="ac-state-clear" options={CITY_OPTIONS} defaultValue="seoul" />
        <FieldDescription>Backspace나 Delete로도 지울 수 있습니다.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ac-state-disabled">비활성화</FieldLabel>
        <Autocomplete id="ac-state-disabled" options={CITY_OPTIONS} defaultValue="seoul" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-option-disabled">선택 불가 항목</FieldLabel>
        <Autocomplete id="ac-state-option-disabled" options={CITY_OPTIONS} />
        <FieldDescription>제주특별자치도는 선택할 수 없습니다.</FieldDescription>
      </Field>
    </div>
  );
};
