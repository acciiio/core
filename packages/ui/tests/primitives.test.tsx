import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Calendar } from "../src/calendar.js";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxInput,
  ComboboxValue,
  useComboboxAnchor,
} from "../src/combobox.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../src/input-group.js";

const Tags = () => {
  const anchor = useComboboxAnchor();
  return (
    <Combobox multiple defaultValue={["Blue", "Green"]}>
      <ComboboxChips ref={anchor}>
        <ComboboxValue>
          {(values: string[]) =>
            values.map((value) => (
              <ComboboxChip key={value} showRemove={value !== "Green"}>
                {value}
              </ComboboxChip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput aria-label="Tag" />
      </ComboboxChips>
    </Combobox>
  );
};
it("Accio! removes a chip without removing its non-removable neighbor", async () => {
  render(<Tags />);
  expect(screen.getByLabelText("Tag")).toBeTruthy();
  await userEvent.click(within(screen.getByText("Blue")).getByRole("button"));
  expect(screen.queryByText("Blue")).toBeNull();
  expect(within(screen.getByText("Green")).queryByRole("button")).toBeNull();
});
it("Accio! clears a combobox by its explicit clear control", async () => {
  const onChange = vi.fn();
  render(
    <Combobox defaultValue="Blue" onValueChange={onChange}>
      <ComboboxInput showClear showTrigger={false} />
    </Combobox>,
  );
  await userEvent.click(screen.getByRole("button"));
  expect(onChange).toHaveBeenCalledExactlyOnceWith(null, expect.anything());
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("");
});
it("Accio! does not redirect clicks on nested buttons to the input", async () => {
  const user = userEvent.setup();
  render(
    <InputGroup>
      <InputGroupInput />
      <InputGroupAddon>
        Focus<InputGroupButton>Action</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>,
  );
  const input = screen.getByRole("textbox");
  await user.click(screen.getByText("Focus"));
  expect(document.activeElement).toBe(input);
  await user.click(screen.getByText("Action"));
  expect(document.activeElement).not.toBe(input);
});
it("Accio! renders numbered calendar weeks and disables dates outside the selection window", () => {
  render(
    <Calendar
      mode="single"
      showWeekNumber
      defaultMonth={new Date(2024, 1, 1)}
      disabled={{ before: new Date(2024, 1, 14) }}
    />,
  );
  const grid = within(screen.getByRole("grid"));
  expect(grid.getByText<HTMLButtonElement>("13").disabled).toBe(true);
  expect(grid.getByText<HTMLButtonElement>("14").disabled).toBe(false);
  expect(grid.getAllByRole("rowheader").length).toBeGreaterThan(3);
});
