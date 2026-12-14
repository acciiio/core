import { LabCodeExample } from "./lab-code-example";
import { LabExampleDialog } from "./lab-example-dialog";
import { LabExampleResizable } from "./lab-example-resizable";
import { LabExampleScroll } from "./lab-example-scroll";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabLayoutPage = () => (
  <LabPageLayout
    title="Layout and overlays"
    description="Scroll areas, split panels and full-screen dialogs."
  >
    <LabSection
      id="scroll"
      title="ScrollArea"
      description="Focus the viewport and use Page Down to scroll."
    >
      <LabCodeExample file="lab-example-scroll.tsx">
        <LabExampleScroll />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="resizable"
      title="Resizable"
      description="Drag the separator or focus it and use arrow keys."
    >
      <LabCodeExample file="lab-example-resizable.tsx">
        <LabExampleResizable />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="dialog"
      title="ModalLayout"
      description="Compare full-screen behavior at all widths and on phones only. The header and footer stay visible."
    >
      <LabCodeExample file="lab-example-dialog.tsx">
        <LabExampleDialog />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
