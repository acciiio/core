import { LabCodeExample } from "./lab-code-example";
import { LabExampleAccordion } from "./lab-example-accordion";
import { LabExamplePagination } from "./lab-example-pagination";
import { LabExampleSegmented } from "./lab-example-segmented";
import { LabExampleSteps } from "./lab-example-steps";
import { LabExampleTabs } from "./lab-example-tabs";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabNavigationPage = () => (
  <LabPageLayout
    title="Navigation"
    description="Tabs, accordion, segmented controls, steps and pagination."
  >
    <LabSection
      id="tabs"
      title="Tabs"
      description="Compare the default and line styles. Navigate with arrow keys."
    >
      <LabCodeExample file="lab-example-tabs.tsx">
        <LabExampleTabs />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="segmented"
      title="SegmentedControl"
      description="Use arrow keys to switch between mutually exclusive views."
    >
      <LabCodeExample file="lab-example-segmented.tsx">
        <LabExampleSegmented />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="accordion"
      title="Accordion"
      description="Allow multiple panels to remain open or omit multiple to open one at a time."
    >
      <LabCodeExample file="lab-example-accordion.tsx">
        <LabExampleAccordion />
      </LabCodeExample>
    </LabSection>
    <LabSection id="steps" title="Steps" description="The current step is zero-based.">
      <LabCodeExample file="lab-example-steps.tsx">
        <LabExampleSteps />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="pagination"
      title="Pagination"
      description="Changing the page size resets the current page."
    >
      <LabCodeExample file="lab-example-pagination.tsx">
        <LabExamplePagination />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
