"use client";

import { LabAutocompleteCustomOptions } from "./lab-autocomplete-custom-options";
import { LabAutocompleteForm } from "./lab-autocomplete-form";
import { LabAutocompleteMultiple } from "./lab-autocomplete-multiple";
import { LabAutocompleteStates } from "./lab-autocomplete-states";
import { LabAutocompleteValueModes } from "./lab-autocomplete-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabAutocompletePage = () => {
  return (
    <LabPageLayout title="Autocomplete" description="검색해서 원하는 항목을 고릅니다.">
      <LabSection id="states" title="기본 상태">
        <LabAutocompleteStates />
      </LabSection>
      <LabSection
        id="multiple"
        title="다중 선택"
        description="multiple을 켜면 선택한 항목이 칩으로 표시됩니다."
      >
        <LabAutocompleteMultiple />
      </LabSection>
      <LabSection
        id="custom-options"
        title="목록 꾸미기"
        description="표시 형식을 바꿔도 검색은 label을 기준으로 합니다."
      >
        <LabAutocompleteCustomOptions />
      </LabSection>
      <LabSection id="value-modes" title="선택값 관리">
        <LabAutocompleteValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="지역과 배송 지역은 필수입니다."
      >
        <LabAutocompleteForm />
      </LabSection>
    </LabPageLayout>
  );
};
