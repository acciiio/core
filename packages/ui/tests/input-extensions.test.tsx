import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef } from "react";
import { expect, it, vi } from "vitest";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "../src/attachment.js";
import { Autocomplete } from "../src/autocomplete.js";
import { Button } from "../src/button.js";
import { ColorPicker } from "../src/color-picker.js";
import { DateRangeInput } from "../src/date-input.js";
import { FileUpload } from "../src/file-upload.js";
import { FormattedInput } from "../src/formatted-input.js";
import { Input } from "../src/input.js";
import { InputOTP as InputOtp } from "../src/input-otp.js";
import { SearchInput } from "../src/search-input.js";
import { Select } from "../src/select.js";
import { Slider } from "../src/slider.js";
import { TagInput } from "../src/tag-input.js";
import { CountedTextarea } from "../src/textarea.js";

it("Accio! matches field heights, counts typing and disables the pending action", async () => {
  const onClick = vi.fn();
  render(
    <>
      <Input aria-label="Name" controlSize="sm" />
      <Select aria-label="State" options={[]} controlSize="sm" />
      <CountedTextarea maxLength={3} />
      <Button loading loadingText="Saving" onClick={onClick}>
        Save
      </Button>
    </>,
  );
  expect(screen.getByLabelText("Name").dataset.size).toBe("sm");
  expect(screen.getByLabelText("State").dataset.size).toBe("sm");
  const user = userEvent.setup();
  await user.type(screen.getByRole("textbox", { name: "" }), "abcd");
  expect(screen.getByText("3/3")).toBeTruthy();
  await user.click(screen.getByText("Saving"));
  expect(onClick).not.toHaveBeenCalled();
});

it("Accio! ignores composition Enter and restores focus after clearing", async () => {
  const onSearch = vi.fn();
  render(<SearchInput onSearch={onSearch} />);
  const input = screen.getByRole("searchbox");
  const user = userEvent.setup();
  await user.type(input, "서울");
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  expect(onSearch).not.toHaveBeenCalled();
  await user.keyboard("{Enter}");
  expect(onSearch).toHaveBeenCalledWith("서울");
  await user.click(screen.getByLabelText("Clear search"));
  expect(document.activeElement).toBe(input);
  expect(screen.getByDisplayValue("")).toBe(input);
});

it("Accio! formats only the visible field and submits bounded digits", async () => {
  const { container } = render(
    <form>
      <FormattedInput
        name="tax"
        maxDigits={5}
        format={(s) => s.replace(/^(\d{3})(\d+)/, "$1-$2")}
      />
    </form>,
  );
  await userEvent.setup().type(screen.getByRole("textbox"), "12a3456");
  expect(screen.getByDisplayValue("123-45")).toBeTruthy();
  expect(new FormData(container.getElementsByTagName("form")[0]).get("tax")).toBe("12345");
});

it("Accio! trims, deduplicates and removes tags without submitting the pending input", async () => {
  const { container } = render(
    <form>
      <TagInput name="tag" />
    </form>,
  );
  const input = screen.getByRole("textbox");
  const user = userEvent.setup();
  await user.type(input, " one ,one{Enter}two{Enter}three{Enter}{Backspace}");
  expect(new FormData(container.getElementsByTagName("form")[0]).getAll("tag")).toEqual([
    "one",
    "two",
  ]);
  await user.click(screen.getByLabelText("Remove one"));
  expect(screen.queryByText("one")).toBeNull();
});

it("Accio! accepts a pasted code and reports completion", async () => {
  const complete = vi.fn();
  render(
    <>
      <label htmlFor="code">Code</label>
      <InputOtp id="code" length={4} onValueComplete={complete} />
    </>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByRole("textbox", { name: "Code" }));
  await user.paste("1234");
  await waitFor(() => expect(complete.mock.calls[0]?.[0]).toBe("1234"));
});

it("Accio! moves one handle of a range independently", async () => {
  const onChange = vi.fn();
  render(
    <>
      <Slider label="Volume" defaultValue={15} />
      <Slider label="Range" defaultValue={[10, 90]} onChange={onChange} />
    </>,
  );
  const inputs = screen.getAllByRole("slider");
  expect(inputs).toHaveLength(3);
  inputs[1].focus();
  await userEvent.setup().keyboard("{ArrowRight}");
  expect(onChange.mock.calls[0][0]).toEqual([11, 90]);
});

it("Accio! normalizes hex codes and rolls invalid edits back on blur", async () => {
  const change = vi.fn();
  render(<ColorPicker label="Ink" onChange={change} />);
  const hex = screen.getByRole("textbox");
  fireEvent.change(hex, { target: { value: "AB01FF" } });
  expect(change).toHaveBeenLastCalledWith("#ab01ff");
  fireEvent.change(hex, { target: { value: "#f" } });
  expect(hex.getAttribute("aria-invalid")).toBe("true");
  fireEvent.blur(hex);
  expect((hex as HTMLInputElement).value === "#ab01ff").toBeTruthy();
  fireEvent.change(screen.getByLabelText("Ink"), { target: { value: "#111111" } });
  expect(change).toHaveBeenLastCalledWith("#111111");
});

const transferFiles = (files: File[]) => {
  const transfer = new DataTransfer();
  for (const file of files) transfer.items.add(file);
  return transfer;
};

it("Accio! rejects unknown file types even with empty accept entries and describes the error", () => {
  const change = vi.fn();
  render(<FileUpload accept=".pdf, " onChange={change} />);
  const input = screen.getByLabelText("Choose or drop files");
  const drop = (name: string) =>
    fireEvent(
      screen.getByText("Choose or drop files"),
      new DragEvent("drop", { bubbles: true, dataTransfer: transferFiles([new File([], name)]) }),
    );
  drop("other.bin");
  expect(change).not.toHaveBeenCalled();
  const alert = screen.getByRole("alert");
  expect(alert.textContent).toContain("unsupported type");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe(alert.id);
  drop("valid.PDF");
  expect(change).toHaveBeenCalledOnce();
  expect(input.hasAttribute("aria-describedby")).toBe(false);
});

it("Accio! preserves the forwarded ref and only resets with the current form owner", async () => {
  const input = createRef<HTMLInputElement>();
  const fields = (form: string) => (
    <>
      <form id="first">
        <button type="reset">Reset first</button>
      </form>
      <form id="second">
        <button type="reset">Reset second</button>
      </form>
      <SearchInput ref={input} form={form} defaultValue="base" />
      <FormattedInput form={form} value="42" format={(s) => s} readOnly />
    </>
  );
  const view = render(fields("first"));
  const user = userEvent.setup();
  expect(input.current).toBe(screen.getByRole("searchbox"));
  await user.type(screen.getByRole("searchbox"), "!");
  view.rerender(fields("second"));
  await user.click(screen.getByText("Reset first"));
  expect(input.current?.value).toBe("base!");
  await user.click(screen.getByText("Reset second"));
  expect(input.current?.value).toBe("base");
  expect(screen.getByDisplayValue("42")).toBeTruthy();
});

it("Accio! honors cancelled resets and restores submitted values and pending input", async () => {
  const { container } = render(
    <form>
      <SearchInput defaultValue="first" name="q" />
      <FormattedInput aria-label="Code" name="code" defaultValue="12" format={(s) => s} />
      <TagInput aria-label="Labels" defaultValue={["A"]} name="labels" />
      <ColorPicker label="Ink" name="color" defaultValue="#112233" />
      <button type="reset">Reset</button>
    </form>,
  );
  const user = userEvent.setup();
  const form = container.getElementsByTagName("form")[0];
  await user.type(screen.getByRole("searchbox"), "!");
  await user.type(screen.getByLabelText("Code"), "3");
  await user.type(screen.getByLabelText("Labels"), "B,pending");
  fireEvent.change(screen.getByLabelText("Ink hex"), { target: { value: "#abcdef" } });
  const data = () => [...new FormData(form).values()];
  const reset = screen.getByText("Reset");
  form.addEventListener("reset", (event) => event.preventDefault(), { once: true });
  await user.click(reset);
  expect(data()).toEqual(["first!", "123", "A", "B", "#abcdef"]);
  await user.click(reset);
  await waitFor(() => expect(data()).toEqual(["first", "12", "A", "#112233"]));
  expect(screen.getByLabelText<HTMLInputElement>("Labels").value).toBe("");
  expect(screen.getByLabelText<HTMLInputElement>("Ink hex").value).toBe("#112233");
});

it("Accio! validates dropped files, syncs form data and releases preview URLs", async () => {
  const { container } = render(
    <form>
      <FileUpload
        name="files"
        multiple
        maxFiles={2}
        maxBytes={3}
        accept=".pdf,text/plain,image/*"
      />
    </form>,
  );
  const revoke = vi.spyOn(URL, "revokeObjectURL");
  const label = screen.getByText("Choose or drop files");
  const image = new File(["ok"], "photo.png", { type: "image/png" });
  fireEvent.dragOver(label);
  fireEvent(
    label,
    new DragEvent("drop", {
      bubbles: true,
      dataTransfer: transferFiles([
        image,
        image,
        new File([], "bad.exe"),
        new File(["large"], "large.pdf"),
        new File(["ok"], "b", { type: "text/plain" }),
        new File([], "x.pdf"),
      ]),
    }),
  );
  expect(screen.getByText("photo.png").closest("[data-slot=attachment]")?.textContent).toContain(
    "2 bytes",
  );
  const alert = screen.getByRole("alert").textContent;
  for (const reason of ["unsupported type", "file too large", "too many files"])
    expect(alert).toContain(reason);
  const form = container.getElementsByTagName("form")[0];
  expect(new FormData(form).getAll("files")).toHaveLength(2);
  fireEvent.drop(label, { dataTransfer: transferFiles([image]) });
  expect(screen.queryByRole("alert")).toBeNull();
  expect(new FormData(form).getAll("files")).toHaveLength(2);
  await userEvent.setup().click(screen.getByLabelText("Remove photo.png"));
  expect(revoke).toHaveBeenCalledOnce();
  expect(new FormData(form).getAll("files")).toHaveLength(1);
});

it("Accio! replaces a single selection and blocks drops when disabled", async () => {
  const onChange = vi.fn();
  const view = render(<FileUpload onChange={onChange} />);
  const file = new File(["text"], "notes.txt");
  const input = screen.getByLabelText<HTMLInputElement>("Choose or drop files");
  input.files = transferFiles([file]).files;
  fireEvent.change(input);
  expect(onChange).toHaveBeenCalledWith([file]);
  view.rerender(<FileUpload disabled onChange={onChange} />);
  fireEvent.drop(screen.getByText("Choose or drop files"), { dataTransfer: transferFiles([file]) });
  expect(onChange).toHaveBeenCalledOnce();
});

it("Accio! applies date presets at click time and closes the calendar", async () => {
  const change = vi.fn();
  const range = { from: "2026-01-01", to: "2026-01-07" };
  render(<DateRangeInput onChange={change} presets={[{ label: "Week", range: () => range }]} />);
  const user = userEvent.setup();
  await user.click(screen.getByLabelText("Open calendar"));
  await user.click(await screen.findByText("Week"));
  expect(change).toHaveBeenCalledWith(range);
  expect(screen.getByDisplayValue(range.to)).toBeTruthy();
});

it("Accio! shows server hits without local filtering and keeps selected labels across pages", async () => {
  const onSearch = vi.fn();
  const remote = { onSearch, selectedOptions: [{ value: "k", label: "Seoul" }] };
  const props = { defaultValue: "k", "aria-label": "City" };
  const options = [{ value: "b", label: "Busan" }];
  const view = render(<Autocomplete {...props} remote={remote} options={options} />);
  const user = userEvent.setup();
  await user.click(screen.getByText("Seoul"));
  await user.type(await screen.findByPlaceholderText("Search"), "PUS");
  expect(onSearch).toHaveBeenLastCalledWith("PUS");
  expect(screen.getByText("Busan")).toBeTruthy();
  view.rerender(
    <Autocomplete {...props} remote={{ ...remote, loading: true }} options={options} />,
  );
  expect(screen.getByText("Loading…")).toBeTruthy();
  view.rerender(
    <Autocomplete {...props} remote={{ ...remote, error: "Offline" }} options={options} />,
  );
  expect(screen.getByRole("alert").textContent).toContain("Offline");
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  view.rerender(<Autocomplete multiple defaultValue={["k"]} remote={remote} options={options} />);
  expect(screen.getByLabelText("Remove Seoul")).toBeTruthy();
});

it("Accio! deletes adjacent digits at a format separator in either direction", () => {
  const change = vi.fn();
  render(
    <FormattedInput
      defaultValue="12345"
      format={(s) => s.replace(/^(\d{3})(\d+)/, "$1-$2")}
      onChange={change}
    />,
  );
  const input = screen.getByRole<HTMLInputElement>("textbox");
  fireEvent.input(input, {
    target: { value: "12345", selectionStart: 3 },
    inputType: "deleteContentBackward",
  });
  expect(change).toHaveBeenLastCalledWith("1245");
  fireEvent.input(input, {
    target: { value: "1245", selectionStart: 3 },
    inputType: "deleteContentForward",
  });
  expect(change).toHaveBeenLastCalledWith("124");
  expect(input.value).toBe("124");
});

it("Accio! restores the counter, file list and native submission on form reset", async () => {
  const original = new File(["initial"], "initial.txt");
  const { container } = render(
    <form>
      <CountedTextarea defaultValue="Note" maxLength={60} />
      <FileUpload defaultValue={[original]} name="files" accept=".txt" />
      <button type="reset">Reset</button>
    </form>,
  );
  const user = userEvent.setup();
  await user.type(screen.getByRole("textbox"), "s");
  expect(screen.getByText("5/60")).toBeTruthy();
  await user.click(screen.getByLabelText("Remove initial.txt"));
  expect(screen.queryByText("initial.txt")).toBeNull();
  await user.click(screen.getByText("Reset"));
  expect(await screen.findByText("4/60")).toBeTruthy();
  expect(screen.getByText("initial.txt")).toBeTruthy();
  expect((new FormData(container.getElementsByTagName("form")[0]).get("files") as File).name).toBe(
    "initial.txt",
  );
});

it("Accio! keeps preview and remove actions independent in an attachment group", async () => {
  const preview = vi.fn(),
    remove = vi.fn();
  render(
    <AttachmentGroup>
      <Attachment state="processing">
        <AttachmentMedia>PDF</AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Brief</AttachmentTitle>
        </AttachmentContent>
        <AttachmentTrigger aria-label="Preview" onClick={preview} />
        <AttachmentActions>
          <AttachmentAction aria-label="Remove" onClick={remove} />
        </AttachmentActions>
      </Attachment>
    </AttachmentGroup>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Preview" }));
  await user.click(screen.getByRole("button", { name: "Remove" }));
  expect(preview).toHaveBeenCalledOnce();
  expect(remove).toHaveBeenCalledOnce();
  expect(
    screen.getByText("Brief").closest("[data-slot=attachment]")?.getAttribute("data-state"),
  ).toBe("processing");
});

it("Accio! respects a zero file limit in single mode without replacing the original", () => {
  const original = new File(["original"], "original.txt");
  const onChange = vi.fn();
  render(<FileUpload maxFiles={0} defaultValue={[original]} onChange={onChange} />);
  const input = screen.getByLabelText<HTMLInputElement>("Choose or drop files");
  input.files = transferFiles([new File(["new"], "new.txt")]).files;
  fireEvent.change(input);
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole("alert").textContent).toContain("too many files");
  expect(input.files?.item(0)?.name).toBe(original.name);
});
