import { LabCodeExample } from "./lab-code-example";
import { LabExampleAvatar } from "./lab-example-avatar";
import { LabExampleDescriptions } from "./lab-example-descriptions";
import { LabExampleStatistic } from "./lab-example-statistic";
import { LabExampleTimeline } from "./lab-example-timeline";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabRecordsPage = () => (
  <LabPageLayout title="Data display" description="Avatars, metrics, descriptions and timelines.">
    <LabSection
      id="avatar"
      title="Avatar"
      description="Use an image, the name initials or a custom fallback."
    >
      <LabCodeExample file="lab-example-avatar.tsx">
        <LabExampleAvatar />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="statistic"
      title="Statistic"
      description="Use lowerIsBetter for costs and latency."
    >
      <LabCodeExample file="lab-example-statistic.tsx">
        <LabExampleStatistic />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="descriptions"
      title="Descriptions"
      description="Key and value pairs stack in narrow containers."
    >
      <LabCodeExample file="lab-example-descriptions.tsx">
        <LabExampleDescriptions />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="timeline"
      title="Timeline"
      description="Show ordered events with machine-readable dates."
    >
      <LabCodeExample file="lab-example-timeline.tsx">
        <LabExampleTimeline />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
