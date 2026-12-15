import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { DateInput, DateRangeInput } from "../src/date-input.js";
import { TimeInput, TimeRangeInput } from "../src/time-input.js";

it.each([
  ["date", DateInput, "20240229", "2024-02-29", "20230229"],
  ["time", TimeInput, "930", "09:30", "24:99"],
] as const)(
  "Accio! %s submits a canonical value before blur without losing invalid text",
  async (_, Input, typed, normalized, invalid) => {
    const onChange = vi.fn();
    const onBlur = vi.fn();
    const user = userEvent.setup();
    render(
      <form aria-label="entry">
        <Input name="value" onChange={onChange} onBlur={onBlur} />
      </form>,
    );
    const field = screen.getByRole<HTMLInputElement>("textbox");
    const data = () => new FormData(screen.getByRole<HTMLFormElement>("form")).get("value");
    await user.type(field, typed);
    expect(field.value).toBe(typed);
    expect(data()).toBe(normalized);
    expect(onChange).toHaveBeenLastCalledWith(normalized);
    await user.tab();
    expect(onBlur).toHaveBeenCalledTimes(1);
    expect(field.value).toBe(normalized);
    await user.clear(field);
    expect(data()).toBe("");
    await user.type(field, invalid);
    await user.tab();
    expect(field.value).toBe(invalid);
    expect(data()).toBe(invalid);
  },
);

const Form = ({ value, disabled = false }: { value: string; disabled?: boolean }) => (
  <form aria-label="dates">
    <DateInput name="day" value={value} disabled={disabled} readOnly />
  </form>
);

it("Accio! syncs external resets and omits disabled values", () => {
  const { rerender } = render(<Form value="2025-01-01" />);
  const form = screen.getByRole<HTMLFormElement>("form");
  expect(screen.getByRole<HTMLButtonElement>("button").disabled).toBe(true);
  expect(new FormData(form).get("day")).toBe("2025-01-01");
  rerender(<Form value="" disabled />);
  expect(new FormData(form).has("day")).toBe(false);
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("");
});
it.each([
  ["date", DateRangeInput, "20260301", "20260303", ["2026-03-01", "2026-03-03"]],
  ["overnight time", TimeRangeInput, "2200", "600", ["22:00", "06:00"]],
] as const)("Accio! submits both %s endpoints in order", (_, Input, from, to, values) => {
  render(
    <form aria-label="range">
      <Input name="window" aria-invalid />
    </form>,
  );
  const boxes = screen.getAllByRole("textbox");
  expect(boxes[1].getAttribute("aria-invalid")).toBe("true");
  fireEvent.change(boxes[0], { target: { value: from } });
  fireEvent.change(boxes[1], { target: { value: to } });
  expect(new FormData(screen.getByRole<HTMLFormElement>("form")).getAll("window")).toEqual(values);
});
it("Accio! keeps off-step minutes when selecting hours, wraps focus and closes on minutes", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<TimeInput defaultValue="23:07" step={15} onChange={onChange} />);
  await user.click(screen.getByLabelText("Open time picker"));
  const hour = within(await screen.findByRole("group", { name: "Hour" }));
  const minute = within(screen.getByRole("group", { name: "Minute" }));
  await waitFor(() => expect(document.activeElement).toBe(hour.getByText("23")));
  expect(fireEvent.keyDown(hour.getByText("23"), { key: "Tab" })).toBe(true);
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(hour.getByText("00"));
  await user.keyboard("{ArrowUp}");
  expect(document.activeElement).toBe(hour.getByText("23"));
  await user.click(hour.getByText("08"));
  expect(onChange).toHaveBeenLastCalledWith("08:07");
  expect(minute.getAllByRole("button")).toHaveLength(4);
  await user.click(minute.getByText("30"));
  expect(onChange).toHaveBeenLastCalledWith("08:30");
  await waitFor(() => expect(screen.queryByRole("group", { name: "Minute" })).toBeNull());
});
it("Accio! opens the time range picker for the requested endpoint", async () => {
  const user = userEvent.setup();
  render(<TimeRangeInput />);
  for (const [name, hour] of [
    ["start", "21"],
    ["end", "04"],
  ]) {
    await user.click(screen.getByLabelText(`Open ${name} time picker`));
    await user.click(within(await screen.findByRole("group", { name: "Hour" })).getByText(hour));
    await user.click(within(screen.getByRole("group", { name: "Minute" })).getByText("30"));
    await waitFor(() => expect(screen.queryByRole("group", { name: "Minute" })).toBeNull());
  }
  expect(screen.getAllByRole<HTMLInputElement>("textbox").map((box) => box.value)).toEqual([
    "21:30",
    "04:30",
  ]);
});
it("Accio! changes the selected calendar day", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<DateInput defaultValue="2024-02-12" onChange={onChange} />);
  await user.click(screen.getByLabelText("Open calendar"));
  const grid = await screen.findByRole("grid");
  expect(screen.getByRole("option", { name: "Feb" })).toBeTruthy();
  await user.click(within(grid).getByText("15"));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2024-02-15");
});
it("Accio! discards an unfinished calendar range and commits only a completed pair", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <DateRangeInput defaultValue={{ from: "2024-02-10", to: "2024-02-11" }} onChange={onChange} />,
  );
  const open = async () => {
    await user.click(screen.getByLabelText("Open calendar"));
    return within((await screen.findAllByRole("grid"))[0]);
  };
  const grid = await open();
  await user.click(grid.getByText("12"));
  expect(onChange).not.toHaveBeenCalled();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryAllByRole("grid")).toHaveLength(0));
  const next = await open();
  await user.click(next.getByText("14"));
  expect(onChange).not.toHaveBeenCalled();
  await user.click(next.getByText("19"));
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ from: "2024-02-14", to: "2024-02-19" });
});

it("Accio! submits dates and times only with their external form and resets both endpoints", async () => {
  render(
    <>
      <form id="owner" aria-label="Owner">
        <button type="reset">Reset</button>
      </form>
      <form aria-label="Other">
        <DateInput name="day" form="owner" defaultValue="2026-01-01" />
        <DateRangeInput name="days" form="owner" />
        <TimeInput name="time" form="owner" defaultValue="12:30" />
        <TimeRangeInput name="hours" form="owner" />
      </form>
    </>,
  );
  const data = (name: string) => [
    ...new FormData(screen.getByRole<HTMLFormElement>("form", { name })).values(),
  ];
  const inputs = screen.getAllByRole("textbox");
  ["20260102", "20260201", "20260202", "1345", "0900", "1815"].forEach((value, index) => {
    fireEvent.change(inputs[index], { target: { value } });
  });
  expect(data("Other")).toEqual([]);
  expect(data("Owner")).toEqual([
    "2026-01-02",
    "2026-02-01",
    "2026-02-02",
    "13:45",
    "09:00",
    "18:15",
  ]);
  await userEvent.click(screen.getByText("Reset"));
  expect(data("Owner")).toEqual(["2026-01-01", "", "", "12:30", "", ""]);
});
