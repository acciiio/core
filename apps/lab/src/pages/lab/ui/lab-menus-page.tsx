import { LabCodeExample } from "./lab-code-example";
import { LabExampleCommand } from "./lab-example-command";
import { LabExampleContext } from "./lab-example-context";
import { LabExampleDropdown } from "./lab-example-dropdown";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabMenusPage = () => (
  <LabPageLayout title="Menus" description="Dropdown, context and searchable commands.">
    <LabSection
      id="dropdown"
      title="DropdownMenu"
      description="Use arrow keys to navigate. Open Export for a submenu."
    >
      <LabCodeExample file="lab-example-dropdown.tsx">
        <LabExampleDropdown />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="context"
      title="ContextMenu"
      description="Right-click the document to see available actions."
    >
      <LabCodeExample file="lab-example-context.tsx">
        <LabExampleContext />
      </LabCodeExample>
    </LabSection>
    <LabSection
      id="command"
      title="Command"
      description="Type a few letters, use the arrows and press Enter."
    >
      <LabCodeExample file="lab-example-command.tsx">
        <LabExampleCommand />
      </LabCodeExample>
    </LabSection>
  </LabPageLayout>
);
