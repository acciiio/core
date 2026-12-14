import { LabCodeExample } from "./lab-code-example";
import { LabExampleAlert } from "./lab-example-alert";
import { LabExampleBadge } from "./lab-example-badge";
import { LabExampleBanner } from "./lab-example-banner";
import { LabExampleProgress } from "./lab-example-progress";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabNoticesPage = () => (
  <LabPageLayout title="Notices" description="Badges, alerts, banners and progress.">
    <LabSection
      id="badge"
      title="Badge"
      description="Combine a size and a status. Keep the text meaningful without color."
    >
      <LabCodeExample file="lab-example-badge.tsx">
        <LabExampleBadge />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="alert"
      title="Alert"
      description="An action and a close button can be used independently."
    >
      <LabCodeExample file="lab-example-alert.tsx">
        <LabExampleAlert />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="banner"
      title="Banner"
      description="Use the edge-to-edge shape above page content."
    >
      <LabCodeExample file="lab-example-banner.tsx">
        <LabExampleBanner />
      </LabCodeExample>
    </LabSection>
    <LabSection id="progress" title="Progress" description="Pass null while the total is unknown.">
      <LabCodeExample file="lab-example-progress.tsx">
        <LabExampleProgress />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
