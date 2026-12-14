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
    <LabPageLayout title="Button" description="View the code below each example.">
      <LabSection id="variants" title="Variants">
        <LabCodeExample file="lab-button-variants.tsx">
          <LabButtonVariants />
        </LabCodeExample>
      </LabSection>
      <LabSection id="sizes" title="Sizes">
        <LabCodeExample file="lab-button-sizes.tsx">
          <LabButtonSizes />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="content"
        title="Text and icons"
        description="Use data-icon to adjust spacing for the icon position."
      >
        <LabCodeExample file="lab-button-content.tsx">
          <LabButtonContent />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="icon-only"
        title="Icon buttons"
        description="Use aria-label to name icon-only buttons."
      >
        <LabCodeExample file="lab-button-icon-only.tsx">
          <LabButtonIconOnly />
        </LabCodeExample>
      </LabSection>
      <LabSection id="states" title="Button states">
        <LabCodeExample file="lab-button-states.tsx">
          <LabButtonStates />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="async"
        title="Async actions"
        description="The button stays disabled while the dispatch request is in progress."
      >
        <LabCodeExample file="lab-button-async.tsx">
          <LabButtonAsync />
        </LabCodeExample>
      </LabSection>
      <LabSection
        id="link"
        title="Links"
        description="Use render and nativeButton={false} for links styled as buttons."
      >
        <LabCodeExample file="lab-button-link.tsx">
          <LabButtonLink />
        </LabCodeExample>
      </LabSection>
      <LabSection id="group" title="Button groups">
        <LabCodeExample file="lab-button-group.tsx">
          <LabButtonGroup />
        </LabCodeExample>
      </LabSection>
      <LabSection id="custom" title="Custom styles">
        <LabCodeExample file="lab-button-custom.tsx">
          <LabButtonCustom />
        </LabCodeExample>
      </LabSection>
    </LabPageLayout>
  );
};
