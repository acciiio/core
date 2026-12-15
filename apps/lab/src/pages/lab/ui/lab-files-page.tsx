import { LabCodeExample } from "./lab-code-example";
import { LabExamplePreview } from "./lab-example-preview";
import { LabExampleUpload } from "./lab-example-upload";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabFilesPage = () => (
  <LabPageLayout
    title="Files and media"
    description="File selection, previews and gallery navigation."
  >
    <LabSection
      id="upload"
      title="FileUpload"
      description="Choose or drop up to three images of at most 2 MB each. Files stay on your device."
    >
      <LabCodeExample file="lab-example-upload.tsx">
        <LabExampleUpload />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="preview"
      title="ImagePreview"
      description="Open the gallery, zoom in and use the left and right arrows."
    >
      <LabCodeExample file="lab-example-preview.tsx">
        <LabExamplePreview />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
