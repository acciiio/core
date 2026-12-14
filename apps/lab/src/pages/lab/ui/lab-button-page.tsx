import { LabButtonAsync } from "./lab-button-async";
import { LabButtonContent } from "./lab-button-content";
import { LabButtonCustom } from "./lab-button-custom";
import { LabButtonGroup } from "./lab-button-group";
import { LabButtonIconOnly } from "./lab-button-icon-only";
import { LabButtonLink } from "./lab-button-link";
import { LabButtonSizes } from "./lab-button-sizes";
import { LabButtonStates } from "./lab-button-states";
import { LabButtonVariants } from "./lab-button-variants";
import { LabCodeExample } from "./lab-code-example";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabButtonPage = () => {
  return (
    <LabPageLayout title="Button" description="각 예제 아래에서 코드를 확인할 수 있습니다.">
      <LabSection id="variants" title="종류">
        <LabCodeExample file="lab-button-variants.tsx">
          <LabButtonVariants />
        </LabCodeExample>
      </LabSection>
      <LabSection id="sizes" title="크기">
        <LabCodeExample file="lab-button-sizes.tsx">
          <LabButtonSizes />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="content"
        title="텍스트와 아이콘"
        description="data-icon으로 아이콘 위치에 맞게 여백을 조절합니다."
      >
        <LabCodeExample file="lab-button-content.tsx">
          <LabButtonContent />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="icon-only"
        title="아이콘 버튼"
        description="아이콘만 쓸 때는 aria-label로 버튼 이름을 지정하세요."
      >
        <LabCodeExample file="lab-button-icon-only.tsx">
          <LabButtonIconOnly />
        </LabCodeExample>
      </LabSection>
      <LabSection id="states" title="버튼 상태">
        <LabCodeExample file="lab-button-states.tsx">
          <LabButtonStates />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="async"
        title="비동기 처리"
        description="배차를 요청하면 전송이 끝날 때까지 버튼이 잠깁니다."
      >
        <LabCodeExample file="lab-button-async.tsx">
          <LabButtonAsync />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="link"
        title="링크"
        description="버튼 모양의 링크에는 render와 nativeButton={false}를 씁니다."
      >
        <LabCodeExample file="lab-button-link.tsx">
          <LabButtonLink />
        </LabCodeExample>
      </LabSection>
      <LabSection id="group" title="버튼 그룹">
        <LabCodeExample file="lab-button-group.tsx">
          <LabButtonGroup />
        </LabCodeExample>
      </LabSection>
      <LabSection id="custom" title="스타일 변경">
        <LabCodeExample file="lab-button-custom.tsx">
          <LabButtonCustom />
        </LabCodeExample>
      </LabSection>
    </LabPageLayout>
  );
};
