import { LabCodeExample } from "./lab-code-example";
import { LabExampleEmpty } from "./lab-example-empty";
import { LabExampleError } from "./lab-example-error";
import { LabExampleLoading } from "./lab-example-loading";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabStatesPage = () => (
  <LabPageLayout title="Feedback states" description="Empty, retry, loading and result screens.">
    <LabSection
      id="empty"
      title="Empty"
      description="Use an action to recover from an empty search."
    >
      <LabCodeExample file="lab-example-empty.tsx">
        <LabExampleEmpty />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="error"
      title="ErrorState and Result"
      description="Retry the failed action and inspect the success state."
    >
      <LabCodeExample file="lab-example-error.tsx">
        <LabExampleError />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="loading"
      title="LoadingOverlay"
      description="Toggle loading and try to focus the underlying action."
    >
      <LabCodeExample file="lab-example-loading.tsx">
        <LabExampleLoading />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
