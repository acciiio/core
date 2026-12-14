"use client";

import { LabModalBasics } from "./lab-modal-basics";
import { LabModalCustom } from "./lab-modal-custom";
import { LabModalData } from "./lab-modal-data";
import { LabModalLive } from "./lab-modal-live";
import { LabModalPlayground } from "./lab-modal-playground";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabModalPage = () => {
  return (
    <LabPageLayout title="Modal" description="openModal()로 창을 열고 await로 결과를 받습니다.">
      <LabSection id="basics" title="알림과 확인">
        <LabModalBasics />
      </LabSection>
      <LabSection
        id="playground"
        title="모달 설정"
        description="위치와 너비, 버튼 배치를 바꿔 보세요."
      >
        <LabModalPlayground />
      </LabSection>
      <LabSection
        id="data"
        title="주문 편집"
        description="주문을 저장하면 목록이 바뀝니다. 삭제 전에는 한 번 더 확인합니다."
      >
        <LabModalData />
      </LabSection>
      <LabSection id="live" title="실시간 검색">
        <LabModalLive />
      </LabSection>
      <LabSection
        id="custom"
        title="맞춤 모달"
        description="ModalLayout 없이 만든 차량 선택 창입니다."
      >
        <LabModalCustom />
      </LabSection>
    </LabPageLayout>
  );
};
