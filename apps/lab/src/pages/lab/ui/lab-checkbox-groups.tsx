import { CheckboxGroup } from "@acciiio/ui/checkbox-group";
import { FieldDescription, FieldLegend, FieldSet } from "@acciiio/ui/field";

import { CARGO_OPTIONS, CHANNEL_OPTIONS } from "../config/lab-checkbox-options";

export const LabCheckboxGroups = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <FieldSet>
        <FieldLegend variant="label">설명이 있는 목록</FieldLegend>
        <CheckboxGroup options={CHANNEL_OPTIONS} defaultValue={["sms"]} />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">가로</FieldLegend>
        <CheckboxGroup options={CARGO_OPTIONS} orientation="horizontal" />
        <FieldDescription>공간이 부족하면 다음 줄로 넘어갑니다.</FieldDescription>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">전체 선택</FieldLegend>
        <CheckboxGroup options={CARGO_OPTIONS} showSelectAll defaultValue={["general", "frozen"]} />
        <FieldDescription>일부만 선택하면 ‘전체’에 −가 표시됩니다.</FieldDescription>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">카드형</FieldLegend>
        <CheckboxGroup options={CHANNEL_OPTIONS} variant="card" defaultValue={["email"]} />
        <FieldDescription>카드 어디를 눌러도 선택됩니다.</FieldDescription>
      </FieldSet>
    </div>
  );
};
