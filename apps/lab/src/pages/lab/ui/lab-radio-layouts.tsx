import { FieldDescription, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";

import { PERIOD_OPTIONS, SERVICE_OPTIONS } from "../config/lab-radio-options";

export const LabRadioLayouts = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <FieldSet>
        <FieldLegend variant="label">설명이 있는 목록</FieldLegend>
        <RadioGroup options={SERVICE_OPTIONS} defaultValue="standard" />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">가로</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} orientation="horizontal" defaultValue="day" />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">카드형</FieldLegend>
        <RadioGroup options={SERVICE_OPTIONS} variant="card" defaultValue="express" />
        <FieldDescription>카드 어디를 눌러도 선택됩니다.</FieldDescription>
      </FieldSet>
    </div>
  );
};
