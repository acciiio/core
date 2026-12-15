import type { Route } from "next";

interface LabGroup {
  id: string;
  title: string;
  items: { title: string; description: string; to: Route }[];
}

export const LAB_GROUPS = [
  {
    id: "basics",
    title: "Foundations",
    items: [
      {
        title: "Foundations",
        description: "Colors, typography, spacing, radii and shadows",
        to: "/lab/foundations",
      },
      {
        title: "Utilities",
        description: "Copy, overflow text and keyboard shortcuts",
        to: "/lab/utilities",
      },
    ],
  },
  {
    id: "inputs",
    title: "Inputs",
    items: [
      { title: "Input", description: "Single-line text and passwords", to: "/lab/input" },
      { title: "Textarea", description: "Multiline text and character count", to: "/lab/textarea" },
      { title: "Number", description: "Amounts and quantities", to: "/lab/number" },
      {
        title: "Text entry",
        description: "Search, formatted numbers, tags and OTP",
        to: "/lab/entry",
      },
      {
        title: "Field options",
        description: "Sliders, colors, field sizes and date presets",
        to: "/lab/controls",
      },
      {
        title: "Files and media",
        description: "File selection, previews and gallery navigation",
        to: "/lab/files",
      },
      {
        title: "Editing",
        description: "Rich text, character counts and remote search",
        to: "/lab/editing",
      },
    ],
  },
  {
    id: "choices",
    title: "Selection",
    items: [
      { title: "Select", description: "Choose one item", to: "/lab/select" },
      {
        title: "Autocomplete",
        description: "Search and multiple selection",
        to: "/lab/autocomplete",
      },
      { title: "Checkbox", description: "Accept terms and select all", to: "/lab/checkbox" },
      { title: "Radio Group", description: "Compare and choose one", to: "/lab/radio-group" },
      { title: "Switch", description: "Toggle settings", to: "/lab/switch" },
      {
        title: "Trees",
        description: "Keyboard navigation and nested selection",
        to: "/lab/hierarchy",
      },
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
    id: "feedback",
    title: "Feedback",
    items: [
      { title: "Notices", description: "Badges, alerts, banners and progress", to: "/lab/notices" },
      {
        title: "Feedback states",
        description: "Empty, retry, loading and result screens",
        to: "/lab/states",
      },
      { title: "Toast", description: "Notification position and duration", to: "/lab/toast" },
    ],
  },
  {
    id: "movement",
    title: "Navigation and actions",
    items: [
      { title: "Button", description: "Button variants and sizes", to: "/lab/button" },
      {
        title: "Menus",
        description: "Dropdown, context and searchable commands",
        to: "/lab/menus",
      },
      {
        title: "Navigation",
        description: "Tabs, accordion, segmented controls, steps and pagination",
        to: "/lab/navigation",
      },
    ],
  },
  {
    id: "display",
    title: "Data display and overlays",
    items: [
      {
        title: "Data display",
        description: "Avatars, metrics, descriptions and timelines",
        to: "/lab/records",
      },
      {
        title: "Layout and overlays",
        description: "Scroll areas, split panels and full-screen dialogs",
        to: "/lab/layout",
      },
      { title: "Modal", description: "Confirmations and order editing", to: "/lab/modal" },
    ],
  },
] as const satisfies LabGroup[];
