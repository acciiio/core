import type { Route } from "next";

interface LabGroup {
  id: string;
  title: string;
  items: { title: string; description: string; to: Route }[];
}

export const LAB_GROUPS = [
  {
    id: "input",
    title: "Text and numbers",
    items: [
      { title: "Input", description: "Single-line text and passwords", to: "/lab/input" },
      { title: "Textarea", description: "Multiline text and character count", to: "/lab/textarea" },
      { title: "Number", description: "Amounts and quantities", to: "/lab/number" },
    ],
  },
  {
    id: "list",
    title: "Lists",
    items: [
      { title: "Select", description: "Choose one item", to: "/lab/select" },
      {
        title: "Autocomplete",
        description: "Search and multiple selection",
        to: "/lab/autocomplete",
      },
    ],
  },
  {
    id: "controls",
    title: "Choices and settings",
    items: [
      { title: "Checkbox", description: "Accept terms and select all", to: "/lab/checkbox" },
      {
        title: "Radio Group",
        description: "Compare and choose one",
        to: "/lab/radio-group",
      },
      { title: "Switch", description: "Toggle settings", to: "/lab/switch" },
    ],
  },
  {
    id: "datetime",
    title: "Dates and times",
    items: [
      { title: "Date", description: "Dates and date ranges", to: "/lab/date" },
      { title: "Time", description: "Times and time ranges", to: "/lab/time" },
    ],
  },
  {
    id: "actions",
    title: "Buttons and notifications",
    items: [
      { title: "Button", description: "Button variants and sizes", to: "/lab/button" },
      { title: "Toast", description: "Notification position and duration", to: "/lab/toast" },
      { title: "Modal", description: "Confirmations and order editing", to: "/lab/modal" },
    ],
  },
] as const satisfies LabGroup[];
