import { LabCodeExample } from "./lab-code-example";
import { LabExampleCopy } from "./lab-example-copy";
import { LabExampleKeys } from "./lab-example-keys";
import { LabExampleTruncation } from "./lab-example-truncation";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabUtilitiesPage = () => (
  <LabPageLayout title="Utilities" description="Copy, overflow text and keyboard shortcuts.">
    <LabSection
      id="copy"
      title="CopyButton"
      description="Try copying an order reference. Feedback resets after two seconds."
    >
      <LabCodeExample file="lab-example-copy.tsx">
        <LabExampleCopy />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="truncation"
      title="TruncatedText"
      description="Hover, focus or tap clipped text. Resize the viewport to compare overflow."
    >
      <LabCodeExample file="lab-example-truncation.tsx">
        <LabExampleTruncation />
      </LabCodeExample>
    </LabSection>
    <LabSection id="keys" title="Kbd" description="Use one element per key.">
      <LabCodeExample file="lab-example-keys.tsx">
        <LabExampleKeys />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
