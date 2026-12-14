import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef } from "react";
import { expect, it, vi } from "vitest";

import { Button } from "../src/button.js";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "../src/button-group.js";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../src/card.js";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "../src/dialog.js";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../src/popover.js";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "../src/sheet.js";
import { Toaster, toast } from "../src/toast.js";

it("Accio! supports button groups, link rendering and disabled actions", async () => {
  const onClick = vi.fn();
  render(
    <Card>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>Members</CardDescription>
        <CardAction>
          <Button disabled onClick={onClick}>
            Delete
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ButtonGroup aria-label="Pages">
          <ButtonGroupText>1 of 2</ButtonGroupText>
          <ButtonGroupSeparator />
          <Button variant="outline" onClick={onClick}>
            Next
          </Button>
        </ButtonGroup>
      </CardContent>
      <CardFooter>
        <Button nativeButton={false} render={<a href="/team" />}>
          View team
        </Button>
      </CardFooter>
    </Card>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByText("Delete"));
  expect(onClick).not.toHaveBeenCalled();
  expect(screen.getByRole("group", { name: "Pages" }).textContent).toContain("1 of 2");
  await user.click(screen.getByText("Next"));
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button", { name: "View team" }).getAttribute("href")).toBe("/team");
});
it("Accio! labels a popover with its title and closes on Escape", async () => {
  render(
    <Popover>
      <PopoverTrigger>Help</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Keyboard</PopoverTitle>
          <PopoverDescription>Esc closes this popup</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByText("Help"));
  expect((await screen.findByRole("dialog", { name: "Keyboard" })).textContent).toContain(
    "Esc closes",
  );
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});
it("Accio! forwards the dialog ref and restores focus on close", async () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <Dialog>
      <DialogTrigger>Launch</DialogTrigger>
      <DialogContent ref={ref} showCloseButton={false}>
        <DialogTitle>Details</DialogTitle>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>,
  );
  const user = userEvent.setup();
  const trigger = screen.getByText("Launch");
  await user.click(trigger);
  const dialog = await screen.findByRole("dialog", { name: "Details" });
  expect(ref.current).toBe(dialog);
  await waitFor(() => expect(document.activeElement).toBe(dialog));
  await user.click(screen.getByRole("button", { name: "Close" }));
  await waitFor(() => expect(document.activeElement).toBe(trigger));
  expect(ref.current).toBeNull();
});
it("Accio! clears a callback ref after a custom close action", async () => {
  const ref = vi.fn<(element: HTMLDivElement | null) => void>();
  render(
    <Dialog defaultOpen>
      <DialogContent ref={ref} showCloseButton={false}>
        <DialogTitle>Preview</DialogTitle>
        <DialogClose>Done</DialogClose>
      </DialogContent>
    </Dialog>,
  );
  const dialog = await screen.findByRole("dialog", { name: "Preview" });
  expect(ref).toHaveBeenLastCalledWith(dialog);
  await userEvent.click(screen.getByText("Done"));
  await waitFor(() => expect(ref).toHaveBeenLastCalledWith(null));
});

it("Accio! opens a sheet and closes it with a custom footer", async () => {
  render(
    <Sheet>
      <SheetTrigger>Filters</SheetTrigger>
      <SheetContent side="left">
        <SheetTitle>Filter by city</SheetTitle>
        <SheetFooter>
          <SheetClose>Apply</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByText("Filters"));
  expect(await screen.findByRole("dialog", { name: "Filter by city" })).toBeTruthy();
  await user.click(screen.getByText("Apply"));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});
it("Accio! updates one toast by id and dismisses it", async () => {
  render(<Toaster />);
  const id = toast.add({ title: "Saving", type: "loading" });
  await screen.findByText("Saving");
  toast.update(id, { title: "Saved", type: "success" });
  await screen.findByText("Saved");
  expect(screen.queryByText("Saving")).toBeNull();
  toast.close(id);
  await waitFor(() => expect(screen.queryByText("Saved")).toBeNull());
});
