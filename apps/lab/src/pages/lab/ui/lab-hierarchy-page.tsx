import { LabCodeExample } from "./lab-code-example";
import { LabExampleTree } from "./lab-example-tree";
import { LabExampleTreeSelect } from "./lab-example-tree-select";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabHierarchyPage = () => (
  <LabPageLayout title="Trees" description="Keyboard navigation and nested selection.">
    <LabSection
      id="tree"
      title="Tree"
      description="Expand with Right, collapse with Left and select with Enter."
    >
      <LabCodeExample file="lab-example-tree.tsx">
        <LabExampleTree />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="tree-select"
      title="TreeSelect"
      description="Choose a folder. Reopen the field to see the selected path."
    >
      <LabCodeExample file="lab-example-tree-select.tsx">
        <LabExampleTreeSelect />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
