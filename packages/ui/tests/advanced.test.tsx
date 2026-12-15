import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Descriptions } from "../src/descriptions.js";
import { Dialog } from "../src/dialog.js";
import { ImagePreview } from "../src/image-preview.js";
import { ModalLayout } from "../src/modal/index.js";
import { Resizable, ResizableHandle, ResizablePanel } from "../src/resizable.js";
import { RichTextEditor } from "../src/rich-text-editor.js";
import { ScrollArea } from "../src/scroll-area.js";
import { Statistic } from "../src/statistic.js";
import { Timeline } from "../src/timeline.js";
import { Tree, type TreeNode } from "../src/tree.js";
import { TreeSelect } from "../src/tree-select.js";

const nodes = [
  { label: "Home", value: "home", children: [{ label: "Readme", value: "doc" }] },
  { label: "Other", value: "other" },
];

it("Accio! moves focus in a large tree without rescanning the whole list", async () => {
  let reads = 0;
  const files = Array.from({ length: 5000 }, (_, i) => ({
    get value() {
      reads++;
      return String(i);
    },
    label: `File ${i}`,
  }));
  render(<Tree label="Files" nodes={files} />);
  const tree = screen.getByRole("tree");
  tree.style.height = "256px";
  tree.style.overflow = "auto";
  const user = userEvent.setup();
  await user.tab();
  reads = 0;
  await user.keyboard("{End}{ArrowUp}");
  expect(document.activeElement?.textContent).toBe("File 4998");
  expect(reads).toBeLessThan(files.length);
});

it("Accio! does not undo an external document replacement into the previous record", async () => {
  const doc = (text: string) => ({
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text }] }],
  });
  const view = render(<RichTextEditor label="Notes" value={doc("First record")} />);
  view.rerender(<RichTextEditor label="Notes" value={doc("Next record")} />);
  const user = userEvent.setup();
  await user.click(screen.getByLabelText("Undo"));
  expect(screen.getByRole("textbox").textContent).toBe("Next record");
});

it("Accio! keeps local undo when the parent echoes an edit", async () => {
  const changed = vi.fn();
  const view = render(<RichTextEditor label="Notes" onChange={changed} />);
  const user = userEvent.setup();
  const input = screen.getByRole("textbox");
  // Vitest renders without the Lab's generated Tailwind styles.
  input.style.whiteSpace = "pre-wrap";
  await user.click(input);
  await user.keyboard("x");
  expect(input.textContent).toBe("x");
  const edit = changed.mock.lastCall?.[0];
  const content = edit.content;
  const read = vi.fn(() => content);
  Object.defineProperty(edit, "content", { get: read });
  view.rerender(<RichTextEditor label="Notes" value={edit} onChange={changed} />);
  expect(read).not.toHaveBeenCalled();
  await user.click(screen.getByLabelText("Undo"));
  expect(input.textContent).toBe("");
});

it("Accio! resets the tree selection and editor without reviving discarded edits", async () => {
  const { container } = render(
    <form>
      <TreeSelect nodes={nodes} label="Folder" name="folder" defaultValue="home" />
      <RichTextEditor label="Notes" name="body" />
      <button type="reset">Reset</button>
    </form>,
  );
  const form = container.getElementsByTagName("form")[0];
  const original = [...new FormData(form).values()];
  const user = userEvent.setup();
  await user.click(screen.getByLabelText("Folder: Home"));
  await user.click(await screen.findByText("Other"));
  const editor = screen.getByRole("textbox");
  editor.style.whiteSpace = "pre-wrap";
  await user.click(editor);
  await user.keyboard("draft");
  expect(new FormData(form).get("folder")).toBe("other");
  expect(new FormData(form).get("body")).toContain("draft");
  await user.click(screen.getByText("Reset"));
  expect([...new FormData(form).values()]).toEqual(original);
  await user.click(screen.getByLabelText("Undo"));
  expect([...new FormData(form).values()]).toEqual(original);
  expect(screen.getByRole("textbox").textContent).toBe("");
  expect(screen.getByLabelText("Folder: Home")).toBeTruthy();
});

it("Accio! navigates visible nodes, moves to the parent and toggles disclosure separately from selection", async () => {
  const select = vi.fn();
  render(<Tree nodes={nodes} label="Files" onChange={select} />);
  const user = userEvent.setup();
  await user.tab();
  await user.keyboard("{ArrowRight}{ArrowRight}{Enter}");
  expect(select).toHaveBeenCalledWith("doc");
  await user.keyboard("{ArrowLeft}");
  expect(document.activeElement?.textContent).toBe("Home");
  await user.keyboard("{ArrowLeft}");
  expect(screen.queryByText("Readme")).toBeNull();
  await user.keyboard("{ArrowDown}{ArrowUp}{End}{ArrowRight}{ArrowLeft}{Home}x");
  expect(document.activeElement?.textContent).toBe("Home");
  const disclosure = document.querySelectorAll("[data-disclosure]")[0];
  await user.click(disclosure);
  expect(screen.getByText("Readme")).toBeTruthy();
  await user.click(screen.getByText("Other"));
  expect(select).toHaveBeenLastCalledWith("other");
  await user.click(disclosure);
  expect(screen.queryByText("Readme")).toBeNull();
});

it("Accio! keeps focus when expansion switches to a virtual list and back", async () => {
  const children = Array.from({ length: 1000 }, (_, i) => ({
    value: String(i),
    label: `File ${i}`,
  }));
  const user = userEvent.setup();
  const select = vi.fn();
  render(
    <Tree label="Files" nodes={[{ value: "root", label: "Root", children }]} onChange={select} />,
  );
  const tree = screen.getByRole("tree");
  tree.style.height = "256px";
  tree.style.overflow = "auto";
  await user.tab();
  await user.keyboard("{ArrowRight}");
  const root = screen.getByText("Root").closest('[role="treeitem"]');
  expect(document.activeElement).toBe(root);
  expect(screen.getAllByRole("treeitem").length).toBeLessThan(30);
  await user.keyboard("{End}{Enter}");
  expect(select).toHaveBeenCalledWith("999");
  expect(document.activeElement?.getAttribute("aria-posinset")).toBe("1000");
  expect(document.activeElement?.getAttribute("aria-setsize")).toBe("1000");
  await user.keyboard("{ArrowLeft}{ArrowLeft}");
  const remaining = screen.getAllByRole("treeitem");
  expect(remaining).toHaveLength(1);
  expect(document.activeElement).toBe(remaining[0]);
  expect(remaining[0].getAttribute("aria-expanded")).toBe("false");
});

it("Accio! opens ancestors of a selected leaf and submits a new selection", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <form>
      <TreeSelect label="Folder" nodes={nodes} name="folder" defaultValue="doc" />
    </form>,
  );
  await user.click(screen.getByLabelText("Folder: Readme"));
  expect(await screen.findByRole("treeitem", { name: "Readme" })).toBeTruthy();
  await user.click(screen.getByText("Other"));
  expect(await screen.findByLabelText("Folder: Other")).toBeTruthy();
  expect(new FormData(container.getElementsByTagName("form")[0]).get("folder")).toBe("other");
});

it("Accio! starts with an unselected tree and placeholder", () => {
  render(<TreeSelect label="Folder" nodes={nodes} />);
  expect(screen.getByLabelText("Folder: Choose an item")).toBeTruthy();
});

it("Accio! saves structured text, supports all format actions, updates external values and hides controls in read-only mode", async () => {
  const doc = (text: string) => ({
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text }] }],
  });
  const changed = vi.fn();
  const view = render(
    <form>
      <RichTextEditor label="Notes" name="body" defaultValue={doc("Draft")} onChange={changed} />
    </form>,
  );
  const box = screen.getByRole("textbox", { name: "Notes" });
  expect(box.textContent).toBe("Draft");
  const user = userEvent.setup();
  const toolbar = screen.getByRole("toolbar", { name: "Notes formatting" });
  await user.tab();
  expect(toolbar.contains(document.activeElement)).toBe(true);
  await user.keyboard("{ArrowRight}");
  expect(document.activeElement).toBe(screen.getByLabelText("Italic"));
  await user.click(box);
  await user.keyboard("{Control>}a{/Control}");
  for (const label of [
    "Bold",
    "Italic",
    "Heading",
    "Bullet list",
    "Numbered list",
    "Undo",
    "Redo",
  ]) {
    const control = screen.getByLabelText(label);
    fireEvent.mouseDown(control);
    fireEvent.click(control);
  }
  await waitFor(() => expect(changed).toHaveBeenCalled());
  const value = new FormData(view.container.getElementsByTagName("form")[0]).get("body");
  expect(JSON.parse(String(value))).toEqual(changed.mock.calls.at(-1)?.[0]);
  view.rerender(
    <form>
      <RichTextEditor label="Notes" value={doc("Review")} readOnly />
    </form>,
  );
  expect(box.textContent).toBe("Review");
  expect(box.isContentEditable).toBe(false);
  expect(screen.queryByLabelText("Bold")).toBeNull();
});

it("Accio! supports full screen and mobile-only dialogs", async () => {
  const view = render(
    <Dialog open>
      <ModalLayout fullScreen title="Full">
        Body
      </ModalLayout>
    </Dialog>,
  );
  expect((await screen.findByRole("dialog")).className).toContain("h-dvh");
  view.rerender(
    <Dialog open>
      <ModalLayout fullScreen="mobile" title="Mobile">
        Body
      </ModalLayout>
    </Dialog>,
  );
  expect(screen.getByRole("dialog").className).toContain("max-sm:h-dvh");
});

it("Accio! shows key values, time and signed trends inside panels", async () => {
  render(
    <Resizable>
      <ResizablePanel>
        <ScrollArea>
          <Descriptions items={[{ label: "Account", value: "James" }]} />
          <Timeline
            items={[
              { id: "1", title: "Joined", description: "Invited", dateTime: "2026-01-01" },
              { id: "2", title: "Left" },
            ]}
          />
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel>
        <Statistic label="Paid" value="20" change={5} />
        <Statistic label="Time" value="1h" change={-4} lowerIsBetter />
        <Statistic label="Cost" value="30" change={0} />
        <Statistic label="Loss" value={2} change={-1} />
      </ResizablePanel>
    </Resizable>,
  );
  expect(screen.getByText("James").tagName).toBe("DD");
  expect(screen.getByText("2026-01-01").tagName).toBe("TIME");
  expect(screen.getByText("+5%").dataset.variant).toBe("success");
  expect(screen.getByText("-4%").dataset.variant).toBe("success");
  expect(screen.getByText("-1%").dataset.variant).toBe("destructive");
  expect(screen.getByRole("separator")).toBeTruthy();
});

it("Accio! wraps a gallery with buttons and arrow keys and resets zoom on navigation", async () => {
  const user = userEvent.setup();
  const images = ["One", "Two"].map((alt) => ({ src: "data:,", alt }));
  const view = render(
    <ImagePreview images={images}>
      <button type="button">Preview</button>
    </ImagePreview>,
  );
  await user.click(screen.getByText("Preview"));
  await user.click(await screen.findByLabelText("Zoom in"));
  expect(screen.getByLabelText("Zoom out")).toBeTruthy();
  await user.click(screen.getByLabelText("Previous image"));
  expect(screen.getByAltText("Two")).toBeTruthy();
  await user.click(screen.getByLabelText("Next image"));
  expect(screen.getByAltText("One")).toBeTruthy();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByAltText("Two")).toBeTruthy();
  await user.keyboard("{ArrowLeft}a{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  view.rerender(
    <ImagePreview images={[]}>
      <button type="button">Preview</button>
    </ImagePreview>,
  );
  expect(screen.queryByText("Preview")).toBeNull();
});

it("Accio! reuses tree paths until the data changes", () => {
  let reads = 0;
  const children = Array.from({ length: 5000 }, (_, i) => ({
    get value() {
      reads++;
      return String(i);
    },
    label: `File ${i}`,
  }));
  const files = [{ value: "root", label: "Root", children }];
  const view = render(<TreeSelect label="File" nodes={files} value="4999" />);
  expect(screen.getByText("File 4999")).toBeTruthy();
  reads = 0;
  for (const value of ["4998", "3890", "missing", "4999"]) {
    view.rerender(<TreeSelect label="File" nodes={files} value={value} />);
    expect(screen.getByText(value === "missing" ? "Choose an item" : `File ${value}`)).toBeTruthy();
  }
  expect(reads).toBeLessThan(50);
  view.rerender(
    <TreeSelect label="File" nodes={[{ value: "4999", label: "Updated" }]} value="4999" />,
  );
  expect(screen.getByText("Updated")).toBeTruthy();
});

it("Accio! resolves deeply nested selections without recursive stack overflow", () => {
  let branch: TreeNode = { label: "Last", value: "leaf" };
  for (let i = 0; i < 12000; i++) {
    branch = { label: "Folder", value: String(i), children: [branch] };
  }
  const view = render(<TreeSelect label="Folder" nodes={[branch]} value="leaf" />);
  expect(screen.getByLabelText("Folder: Last")).toBeTruthy();
  view.rerender(
    <Tree
      label="Folders"
      nodes={[branch]}
      value="leaf"
      expanded={Array.from({ length: 12000 }, (_, i) => String(i))}
    />,
  );
  expect(screen.getByText("Last").closest('[role="treeitem"]')?.getAttribute("aria-level")).toBe(
    "12001",
  );
});

it("Accio! skips reprocessing an unchanged tree when a sibling input updates", () => {
  let reads = 0;
  const files = Array.from({ length: 150 }, (_, i) => ({
    get value() {
      reads++;
      return String(i);
    },
    label: `Item ${i}`,
  }));
  const form = (text: string) => (
    <form>
      <input readOnly value={text} />
      <Tree label="Files" nodes={files} />
    </form>
  );
  const view = render(form("first"));
  reads = 0;
  view.rerender(form("next"));
  expect(screen.getByDisplayValue("next")).toBeTruthy();
  expect(reads).toBe(0);
});
