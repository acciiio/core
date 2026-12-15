import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef } from "react";
import { expect, it, vi } from "vitest";

import { CheckboxGroup } from "../src/checkbox-group.js";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLabelSpacer,
  FieldLegend,
  FieldMessage,
  FieldSeparator,
  FieldSet,
} from "../src/field.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "../src/input-group.js";
import { NumberInput } from "../src/number-input.js";
import { PasswordInput } from "../src/password-input.js";
import { RadioGroup } from "../src/radio-group.js";
import { Switch } from "../src/switch.js";

const OPTIONS = [
  { value: "a", label: "Email", description: "Inbox" },
  { value: "b", label: "SMS", disabled: true },
  { value: "c", label: "Push" },
];

it("Accio! selects only enabled values, exposes a mixed state and clears all", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <form aria-label="channels">
      <CheckboxGroup
        name="channel"
        options={OPTIONS}
        showSelectAll
        variant="card"
        onChange={onChange}
      />
    </form>,
  );
  const [all, email, sms, push] = screen.getAllByRole("checkbox");
  await user.click(email);
  expect(all.getAttribute("aria-checked")).toBe("mixed");
  await user.click(sms);
  expect(onChange).toHaveBeenCalledTimes(1);
  await user.click(all);
  expect(push.getAttribute("aria-checked")).toBe("true");
  expect(sms.getAttribute("aria-checked")).toBe("false");
  const data = new FormData(screen.getByRole<HTMLFormElement>("form"));
  expect(data.getAll("channel")).toEqual(["a", "c"]);
  await user.click(all);
  expect(onChange).toHaveBeenLastCalledWith([]);
});

it("Accio! keeps controlled checkboxes unchanged until their owner updates", async () => {
  const onChange = vi.fn();
  render(
    <CheckboxGroup
      orientation="horizontal"
      renderOption={(item) => `Send ${item.label}`}
      value={["c"]}
      options={OPTIONS}
      onChange={onChange}
    />,
  );
  const email = screen.getByRole("checkbox", { name: "Send Email" });
  await userEvent.click(email);
  expect(onChange).toHaveBeenCalledWith(["c", "a"]);
  expect(email.getAttribute("aria-checked")).toBe("false");
});
it("Accio! focuses the selected radio and skips disabled options on arrow navigation", async () => {
  const ref = createRef<HTMLElement>();
  const onChange = vi.fn();
  render(
    <RadioGroup ref={ref} defaultValue="c" options={OPTIONS} variant="card" onChange={onChange} />,
  );
  const radios = screen.getAllByRole("radio");
  expect(ref.current).toBe(radios[2]);
  ref.current?.focus();
  await userEvent.keyboard("{ArrowUp}");
  expect(onChange).toHaveBeenCalledWith("a");
  expect(document.activeElement).toBe(radios[0]);
});
it("Accio! forwards the radio ref to the first enabled item with no selection", () => {
  const ref = createRef<HTMLElement>();
  render(
    <RadioGroup
      orientation="horizontal"
      options={OPTIONS.slice(1)}
      renderOption={(item) => item.label}
      ref={ref}
      aria-invalid
    />,
  );
  expect(ref.current).toBe(screen.getByRole("radio", { name: "Push" }));
  expect(ref.current?.getAttribute("aria-invalid")).toBe("true");
});
it("Accio! toggles a switch with Space and excludes disabled controls from submission", async () => {
  const { rerender } = render(
    <form aria-label="settings">
      <Switch name="notify" value="on" />
    </form>,
  );
  const toggle = screen.getByRole("switch");
  toggle.focus();
  await userEvent.keyboard(" ");
  const form = screen.getByRole<HTMLFormElement>("form");
  expect(new FormData(form).get("notify")).toBe("on");
  rerender(
    <form aria-label="settings">
      <Switch name="notify" value="on" disabled />
    </form>,
  );
  expect(new FormData(form).has("notify")).toBe(false);
});
it("Accio! toggles password masking without clearing the input or submitting", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn((e) => e.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Field>
        <FieldLabel required htmlFor="password">
          Password
        </FieldLabel>
        <PasswordInput id="password" required {...{ type: "text" }} />
      </Field>
    </form>,
  );
  const input = screen.getByLabelText<HTMLInputElement>(/^Password/);
  expect(input.required).toBe(true);
  await user.type(input, "secret");
  expect(input.type).toBe("password");
  await user.click(screen.getByRole("button", { name: "Show password" }));
  expect(input.type).toBe("text");
  expect(input.value).toBe("secret");
  await user.click(screen.getByRole("button", { name: "Hide password" }));
  expect(input.type).toBe("password");
  expect(onSubmit).not.toHaveBeenCalled();
});
it("Accio! enforces the stepper limits and reports a cleared quantity as null", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <NumberInput
      defaultValue={1000}
      min={995}
      max={1005}
      step={5}
      prefix="$"
      suffix="kg"
      showStepper
      onChange={onChange}
    />,
  );
  const input = screen.getByRole<HTMLInputElement>("textbox");
  expect(input.value).toBe("1,000");
  const up = screen.getByLabelText("Increase");
  await user.click(up);
  await user.click(up);
  expect(onChange).toHaveBeenCalledExactlyOnceWith(1005);
  await user.click(screen.getByLabelText("Decrease"));
  expect(onChange).toHaveBeenLastCalledWith(1000);
  await user.clear(input);
  expect(onChange).toHaveBeenLastCalledWith(null);
});
it("Accio! preserves unformatted read-only numbers", () => {
  render(<NumberInput formatted={false} value={12345} readOnly />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  expect(input.value).toBe("12345");
  expect(input.readOnly).toBe(true);
});
it("Accio! focuses the text area from its addon and respects maxLength", async () => {
  const user = userEvent.setup();
  render(
    <InputGroup>
      <InputGroupTextarea maxLength={3} />
      <InputGroupAddon>
        <InputGroupText>Notes</InputGroupText>
      </InputGroupAddon>
    </InputGroup>,
  );
  const input = screen.getByRole<HTMLTextAreaElement>("textbox");
  await user.click(screen.getByText("Notes"));
  expect(document.activeElement).toBe(input);
  await user.keyboard("abcd");
  expect(input.value).toBe("abc");
});
it("Accio! deduplicates validation messages, prefers explicit content and hides empty errors", () => {
  const errors = [{ message: "Required" }, { message: "Required" }, { message: "Too short" }];
  const { rerender } = render(<FieldError errors={errors} />);
  expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual([
    "Required",
    "Too short",
  ]);
  rerender(<FieldError errors={errors.slice(0, 2)} />);
  expect(screen.getByRole("alert").textContent).toBe("Required");
  rerender(<FieldError errors={errors}>Override</FieldError>);
  expect(screen.getByRole("alert").textContent).toBe("Override");
  rerender(<FieldError errors={[]} />);
  expect(screen.queryByRole("alert")).toBeNull();
});

const Form = ({ invalid = false }) => (
  <FieldSet>
    <FieldLegend>Address</FieldLegend>
    <FieldGroup>
      <FieldLabelSpacer />
      <FieldDescription>Shipping</FieldDescription>
      <FieldSeparator>or</FieldSeparator>
      <FieldMessage description="Hint" errors={invalid ? [{ message: "Invalid" }] : undefined} />
    </FieldGroup>
  </FieldSet>
);

it("Accio! replaces field help with an error", () => {
  const { rerender } = render(<Form />);
  expect(screen.getByText("Hint")).toBeTruthy();
  rerender(<Form invalid />);
  expect(screen.getByRole("alert").textContent).toBe("Invalid");
  expect(screen.queryByText("Hint")).toBeNull();
});

it("Accio! sends a formatted number only to the specified form", () => {
  render(
    <>
      <form aria-label="Owner" id="owner" />
      <form aria-label="Other">
        <NumberInput form="owner" name="amount" defaultValue={1234} />
      </form>
    </>,
  );
  const value = (name: string) =>
    new FormData(screen.getByRole<HTMLFormElement>("form", { name })).get("amount");
  expect(value("Other")).toBeNull();
  expect(value("Owner")).toBe("1234");
});
