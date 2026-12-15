import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../src/accordion.js";
import { Command } from "../src/command.js";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "../src/context-menu.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../src/dropdown-menu.js";
import { Pagination } from "../src/pagination.js";
import { SegmentedControl } from "../src/segmented-control.js";
import { Steps } from "../src/steps.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/tabs.js";

it("Accio! supports checkbox, radio and nested menu actions", async () => {
  const choose = vi.fn();
  render(
    <DropdownMenu>
      <DropdownMenuTrigger>Options</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem closeOnClick={false}>Show</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="light">
          <DropdownMenuRadioItem value="dark" closeOnClick={false}>
            Dark
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
          <DropdownMenuContent side="right">
            <DropdownMenuItem onClick={choose}>CSV</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByText("Options"));
  await user.click(await screen.findByText("Show"));
  expect(screen.getByRole("menuitemcheckbox").getAttribute("aria-checked")).toBe("true");
  await user.click(screen.getByText("Dark"));
  expect(screen.getByRole("menuitemradio").getAttribute("aria-checked")).toBe("true");
  await user.click(screen.getByText("Export"));
  const csv = await screen.findByText("CSV");
  await waitFor(() => expect(getComputedStyle(csv).pointerEvents).not.toBe("none"));
  csv.focus();
  await user.keyboard("{Enter}");
  expect(choose).toHaveBeenCalledOnce();
});

it("Accio! opens contextual actions on right click", async () => {
  render(
    <ContextMenu>
      <ContextMenuTrigger>Target</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Rename</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>,
  );
  fireEvent.contextMenu(screen.getByText("Target"), { button: 2 });
  expect(await screen.findByRole("menuitem")).toBeTruthy();
});

it("Accio! switches tab panels and view options", async () => {
  const onChange = vi.fn();
  render(
    <>
      <Tabs defaultValue="a">
        <TabsList variant="line">
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">One</TabsContent>
        <TabsContent value="b">Two</TabsContent>
      </Tabs>
      <Tabs>
        <TabsList />
      </Tabs>
      <SegmentedControl
        label="Layout"
        defaultValue="grid"
        onChange={onChange}
        options={[
          { value: "grid", label: "Grid" },
          { value: "list", label: "List" },
        ]}
      />
    </>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByText("B"));
  await waitFor(() => expect(screen.getByRole("tabpanel").textContent).toBe("Two"));
  await user.click(screen.getByText("List"));
  expect(onChange.mock.calls[0][0]).toBe("list");
});

it("Accio! keeps both accordion panels open in multiple mode", async () => {
  render(
    <Accordion multiple>
      {["First", "Second"].map((text) => (
        <AccordionItem key={text} value={text}>
          <AccordionTrigger>{text}</AccordionTrigger>
          <AccordionContent>{text} body</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>,
  );
  const user = userEvent.setup();
  for (const text of ["First", "Second"]) await user.click(screen.getByText(text));
  expect(screen.getAllByRole("button", { expanded: true })).toHaveLength(2);
});

it("Accio! identifies the current step and pages over large collections without rendering every page", async () => {
  const size = vi.fn(),
    change = vi.fn();
  render(
    <>
      <Steps
        current={1}
        steps={[
          { label: "Upload" },
          { label: "Review", description: "Check" },
          { label: "Submit" },
        ]}
      />
      <Pagination
        total={200000}
        defaultPage={8}
        onPageChange={change}
        pageSizes={[10, 20]}
        onPageSizeChange={size}
      />
    </>,
  );
  expect(screen.getByText("Check").closest("li")?.getAttribute("aria-current")).toBe("step");
  const nav = within(screen.getByRole("navigation"));
  expect(nav.getAllByRole("button")).toHaveLength(7);
  const user = userEvent.setup();
  await user.click(nav.getByLabelText("Next page"));
  expect(change).toHaveBeenLastCalledWith(9);
  await user.click(nav.getByLabelText("Previous page"));
  expect(change).toHaveBeenLastCalledWith(8);
  await user.click(nav.getByLabelText("Page 20000"));
  expect(nav.getByLabelText("Next page").hasAttribute("disabled")).toBe(true);
  await user.click(nav.getByLabelText("Items per page"));
  await user.click(await screen.findByRole("option", { name: "20 / page" }));
  expect(size).toHaveBeenCalledWith(20);
  expect(change).toHaveBeenLastCalledWith(1);
});

it("Accio! filters commands and runs the keyboard selection", async () => {
  const run = vi.fn();
  render(
    <Command
      items={[
        { value: "new", label: "New", shortcut: "N" },
        { value: "open", label: "Open" },
      ]}
      onSelect={run}
    />,
  );
  const user = userEvent.setup();
  await user.type(screen.getByRole("combobox"), "ope");
  expect(screen.queryByText("New")).toBeNull();
  await user.keyboard("{Enter}");
  expect(run).toHaveBeenCalledWith("open");
});

it("Accio! filters virtual commands and selects a previously unmounted item", async () => {
  const items = Array.from({ length: 500 }, (_, i) => ({ value: String(i), label: `Task ${i}` }));
  const run = vi.fn();
  render(<Command items={items} onSelect={run} />);
  const user = userEvent.setup();
  const list = screen.getByRole("listbox");
  list.style.height = "240px";
  list.style.overflow = "auto";
  expect((await screen.findByText("Task 0")).getAttribute("aria-setsize")).toBe("500");
  await waitFor(() => expect(screen.queryByText("Task 499")).toBeNull());
  const input = screen.getByRole("combobox");
  await user.type(input, "Task 499");
  expect(await screen.findByText("Task 499")).toBeTruthy();
  await user.keyboard("{Enter}");
  expect(run).toHaveBeenCalledExactlyOnceWith("499");
});

it("Accio! exposes real links with the current page size and disables the boundaries", () => {
  const props = {
    total: 200,
    pageSize: 20,
    getPageHref: (page: number, size: number) => `?page=${page}&size=${size}`,
  };
  const view = render(<Pagination {...props} page={5} />);
  const link = (name: string) => screen.getByRole("link", { name });
  expect(link("Previous page").getAttribute("href")).toBe("?page=4&size=20");
  expect(link("Next page").getAttribute("href")).toBe("?page=6&size=20");
  expect(link("Page 5").getAttribute("aria-current")).toBe("page");
  expect(link("Page 10").getAttribute("href")).toBe("?page=10&size=20");
  view.rerender(<Pagination {...props} page={1} />);
  expect(screen.getByRole("button", { name: "Previous page" }).hasAttribute("disabled")).toBe(true);
  view.rerender(<Pagination {...props} page={10} />);
  expect(screen.getByRole("button", { name: "Next page" }).hasAttribute("disabled")).toBe(true);
});
