import { LabCodeExample } from "./lab-code-example";
import { LabExampleCount } from "./lab-example-count";
import { LabExampleEditor } from "./lab-example-editor";
import { LabExampleRemote } from "./lab-example-remote";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabEditingPage = () => (
  <LabPageLayout title="Editing" description="Rich text, character counts and remote search.">
    <LabSection
      id="editor"
      title="RichTextEditor"
      description="Select some text to format it. The form value is a JSON document."
    >
      <LabCodeExample file="lab-example-editor.tsx">
        <LabExampleEditor />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="count"
      title="CountedTextarea"
      description="The counter follows the field length and optional maxLength."
    >
      <LabCodeExample file="lab-example-count.tsx">
        <LabExampleCount />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="remote"
      title="Remote Autocomplete"
      description="Try PUS to match Busan by airport code or error to simulate a failed request."
    >
      <LabCodeExample file="lab-example-remote.tsx">
        <LabExampleRemote />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
