import { LabCodeExample } from "./lab-code-example";
import { LabExampleColor } from "./lab-example-color";
import { LabExampleDates } from "./lab-example-dates";
import { LabExampleSize } from "./lab-example-size";
import { LabExampleSlider } from "./lab-example-slider";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabControlsPage = () => (
  <LabPageLayout title="Field options" description="Sliders, colors, field sizes and date presets.">
    <LabSection
      id="slider"
      title="Slider"
      description="Use arrow keys on an individual thumb to adjust its value."
    >
      <LabCodeExample file="lab-example-slider.tsx">
        <LabExampleSlider />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="color"
      title="ColorPicker"
      description="Choose a color or enter six hexadecimal digits."
    >
      <LabCodeExample file="lab-example-color.tsx">
        <LabExampleColor />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="size"
      title="Input and Select sizes"
      description="Both controls support sm, default and lg through controlSize."
    >
      <LabCodeExample file="lab-example-size.tsx">
        <LabExampleSize />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="dates"
      title="DateRangeInput presets"
      description="Open the calendar to select a range calculated at click time."
    >
      <LabCodeExample file="lab-example-dates.tsx">
        <LabExampleDates />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
