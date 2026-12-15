import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Autocomplete, AutocompleteChip } from "../src/autocomplete.js";
import { Select } from "../src/select.js";

const OPTIONS = [
  { value: "s", label: "Seoul" },
  { value: "b", label: "Busan" },
  { value: "d", label: "Daegu", disabled: true },
];
const GROUPS = [
  { label: "Capital", options: OPTIONS.slice(0, 1) },
  { label: "South", options: OPTIONS.slice(1) },
];

it("Accio! renders custom select groups and values, submits the key, and clears it", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <form aria-label="cities">
      <Select
        options={GROUPS}
        name="city"
        placeholder="Choose"
        onChange={onChange}
        renderGroupLabel={(group) => `${group.label} area`}
        renderOption={(item) => `To ${item.label}`}
        renderValue={(item) => `In ${item.label}`}
      />
    </form>,
  );
  await user.click(screen.getByText("Choose"));
  expect(await screen.findByText("South area")).toBeTruthy();
  expect(screen.getByRole("option", { name: "To Daegu" }).getAttribute("aria-disabled")).toBe(
    "true",
  );
  await user.click(screen.getByRole("option", { name: "To Busan" }));
  expect(await screen.findByText("In Busan")).toBeTruthy();
  expect(new FormData(screen.getByRole<HTMLFormElement>("form")).get("city")).toBe("b");
  await user.click(screen.getByLabelText("Clear selection"));
  expect(onChange.mock.calls).toEqual([["b"], [""]]);
  expect(screen.getByText("Choose")).toBeTruthy();
});
it("Accio! does not mutate a controlled select on keyboard clear", async () => {
  const onChange = vi.fn();
  render(<Select options={OPTIONS} value="s" onChange={onChange} />);
  const trigger = screen.getByRole("combobox");
  await userEvent.click(trigger);
  expect(await screen.findByRole("option", { name: "Seoul" })).toBeTruthy();
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  fireEvent.keyDown(trigger, { key: "Delete" });
  expect(onChange).toHaveBeenCalledExactlyOnceWith("");
  expect(trigger.textContent).toContain("Seoul");
});
it("Accio! searches by label, filters out empty groups and handles no results", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <Autocomplete
      options={GROUPS}
      renderGroupLabel={(g) => `Area ${g.label}`}
      renderOption={(item) => `City ${item.label}`}
      renderValue={(item) => `Selected ${item.label}`}
      emptyText="Nothing here"
      onChange={onChange}
    />,
  );
  await user.click(screen.getByText("Select an option"));
  const search = await screen.findByPlaceholderText("Search");
  expect(screen.getByText("Area Capital")).toBeTruthy();
  await user.type(search, "zzz");
  expect(await screen.findByText("Nothing here")).toBeTruthy();
  await user.clear(search);
  await user.type(search, "bUs");
  expect(screen.queryByText("Area Capital")).toBeNull();
  await user.click(await screen.findByText("City Busan"));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("b");
  expect(screen.getByText("Selected Busan")).toBeTruthy();
  await user.click(screen.getByLabelText("Clear selection"));
  expect(onChange).toHaveBeenLastCalledWith("");
});
it("Accio! retains the first duplicate and skips missing values when rendering grouped chips", () => {
  const options = [...GROUPS, { label: "Duplicates", options: [{ value: "s", label: "Other" }] }];
  render(
    <Autocomplete
      multiple
      disabled
      options={options}
      defaultValue={["b", "missing", "s"]}
      renderChip={(item) => <AutocompleteChip>{`Pick ${item.label}`}</AutocompleteChip>}
    />,
  );
  expect(screen.getByText("Pick Seoul")).toBeTruthy();
  expect(screen.queryByText("Pick Other")).toBeNull();
  expect(screen.queryByLabelText(/^Remove /)).toBeNull();
});
it("Accio! supports removal, picking, Backspace and Delete without duplicate events", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <Autocomplete
      multiple
      options={OPTIONS}
      defaultValue={["s", "b"]}
      onChange={onChange}
      aria-label="Cities"
    />,
  );
  await user.click(screen.getByLabelText("Remove Seoul"));
  const trigger = screen.getByLabelText("Cities");
  await user.click(trigger);
  await user.click(await screen.findByRole("option", { name: "Seoul" }));
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  for (const key of ["ArrowLeft", "Backspace", "Delete", "Delete"])
    fireEvent.keyDown(trigger, { key });
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([["b"], ["b", "s"], ["b"], []]);
  expect(screen.queryByLabelText(/^Remove /)).toBeNull();
});
it("Accio! clears every chip at once", async () => {
  const onChange = vi.fn();
  render(<Autocomplete multiple options={OPTIONS} defaultValue={["s"]} onChange={onChange} />);
  await userEvent.click(screen.getByLabelText("Clear selection"));
  expect(onChange).toHaveBeenCalledExactlyOnceWith([]);
});
it.each([199, 200])(
  "Accio! navigates and filters %i options across the virtualization boundary",
  async (count) => {
    const options = Array.from({ length: count }, (_, i) => ({
      label: `City ${i}`,
      value: String(i),
    }));
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Autocomplete options={options} onChange={onChange} searchPlaceholder="Search" />);
    await user.click(screen.getByText("Select an option"));
    const input = await screen.findByPlaceholderText("Search");
    const first = await screen.findByRole("option", { name: "City 0" });
    expect(first.getAttribute("aria-setsize")).toBe(count === 200 ? "200" : null);
    await user.type(input, `City ${count - 1}`);
    const last = await screen.findByRole("option", { name: `City ${count - 1}` });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    if (count === 200) expect(last.getAttribute("aria-posinset")).toBe("1");
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onChange).toHaveBeenCalledExactlyOnceWith(String(count - 1));
  },
);

it("Accio! submits selects and remote choices to the requested form", () => {
  render(
    <>
      <form aria-label="Owner" id="owner" />
      <form aria-label="Other">
        <Select form="owner" name="one" options={OPTIONS} defaultValue="s" />
        <Autocomplete form="owner" name="two" options={OPTIONS} defaultValue="b" />
        <Autocomplete
          form="owner"
          name="many"
          multiple
          options={[]}
          remote={{ onSearch: vi.fn(), selectedOptions: OPTIONS }}
          defaultValue={["s", "b"]}
        />
      </form>
    </>,
  );
  const data = (name: string) => [
    ...new FormData(screen.getByRole<HTMLFormElement>("form", { name })).values(),
  ];
  expect(data("Other")).toEqual([]);
  expect(data("Owner")).toEqual(["s", "b", "s", "b"]);
});

it("Accio! keeps single and multiple choices when the caller cancels keyboard clearing", () => {
  const prevent = (event: React.KeyboardEvent) => event.preventDefault();
  const changed = vi.fn();
  render(
    <>
      <Select onKeyDown={prevent} options={OPTIONS} defaultValue="s" onChange={changed} />
      <Autocomplete
        onKeyDown={prevent}
        multiple
        options={OPTIONS}
        defaultValue={["b"]}
        onChange={changed}
      />
    </>,
  );
  const fields = screen.getAllByRole("combobox");
  expect(fields).toHaveLength(2);
  for (const field of fields) fireEvent.keyDown(field, { key: "Delete" });
  expect(changed).not.toHaveBeenCalled();
});

it("Accio! keeps the original selection labels without repeatedly scanning remote pages", () => {
  let reads = 0;
  const selectedOptions = Array.from({ length: 2500 }, (_, i) => ({
    get value() {
      reads++;
      return String(i);
    },
    label: `City ${i}`,
  }));
  const remote = { selectedOptions, onSearch: vi.fn() };
  const options: typeof selectedOptions = [];
  const field = (value: string) => <Autocomplete options={options} value={value} remote={remote} />;
  const view = render(field("2499"));
  view.rerender(field("2498"));
  reads = 0;
  view.rerender(field("2350"));
  expect(screen.getByText("City 2350")).toBeTruthy();
  expect(reads).toBeLessThan(50);
  view.rerender(
    <Autocomplete
      options={options}
      value=""
      remote={{ ...remote, selectedOptions: [{ value: "", label: "Reserved" }] }}
    />,
  );
  expect(screen.getByText("Select an option")).toBeTruthy();
});
