import { LabCodeExample } from "./lab-code-example";
import { LabExampleColors } from "./lab-example-colors";
import { LabExampleSpacing } from "./lab-example-spacing";
import { LabExampleTypography } from "./lab-example-typography";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabFoundationsPage = () => (
  <LabPageLayout title="Foundations" description="Colors, typography, spacing, radii and shadows.">
    <LabSection
      id="colors"
      title="Colors"
      description="Switch the theme in the header to inspect the three status palettes."
    >
      <LabCodeExample file="lab-example-colors.tsx">
        <LabExampleColors />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="typography"
      title="Typography"
      description="The theme uses the same type scale in both modes."
    >
      <LabCodeExample file="lab-example-typography.tsx">
        <LabExampleTypography />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="spacing"
      title="Spacing, radius and shadow"
      description="Compare the spacing scale and card surfaces."
    >
      <LabCodeExample file="lab-example-spacing.tsx">
        <LabExampleSpacing />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
