import { render, renderHook } from "@testing-library/react";
import { expect, it } from "vitest";

import { AutocompleteChip } from "../src/autocomplete.js";
import { useModal } from "../src/modal/index.js";
import { useSidebar } from "../src/sidebar.js";

it("Accio! reports missing contexts at the point of misuse", () => {
  expect(() => renderHook(useSidebar)).toThrow("SidebarProvider");
  expect(() => renderHook(useModal)).toThrow("openModal()");
  expect(() => render(<AutocompleteChip />)).toThrow("renderChip");
});
