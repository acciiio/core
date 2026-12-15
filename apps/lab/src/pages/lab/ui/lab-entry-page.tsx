import { LabCodeExample } from "./lab-code-example";
import { LabExampleFormatted } from "./lab-example-formatted";
import { LabExampleOtp } from "./lab-example-otp";
import { LabExampleSearch } from "./lab-example-search";
import { LabExampleTags } from "./lab-example-tags";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabEntryPage = () => (
  <LabPageLayout title="Text entry" description="Search, formatted numbers, tags and OTP.">
    <LabSection
      id="search"
      title="SearchInput"
      description="Press Enter to search. Clear returns focus to the field."
    >
      <LabCodeExample file="lab-example-search.tsx">
        <LabExampleSearch />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="formatted"
      title="FormattedInput"
      description="Format a Korean mobile number while keeping the digits as the submitted value."
    >
      <LabCodeExample file="lab-example-formatted.tsx">
        <LabExampleFormatted />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="tags"
      title="TagInput"
      description="Press Enter or comma to add a tag. Backspace removes the last tag."
    >
      <LabCodeExample file="lab-example-tags.tsx">
        <LabExampleTags />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="otp"
      title="InputOTP"
      description="Type or paste six digits. Use a label for the first slot."
    >
      <LabCodeExample file="lab-example-otp.tsx">
        <LabExampleOtp />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
