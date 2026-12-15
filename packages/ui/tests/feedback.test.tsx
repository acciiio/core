import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "../src/alert.js";
import { Avatar, AvatarGroup } from "../src/avatar.js";
import { Badge } from "../src/badge.js";
import { Banner } from "../src/banner.js";
import { CopyButton } from "../src/copy-button.js";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../src/empty.js";
import { ErrorState } from "../src/error-state.js";
import { Kbd, KbdGroup } from "../src/kbd.js";
import { LoadingOverlay } from "../src/loading-overlay.js";
import { Progress } from "../src/progress.js";
import { Result } from "../src/result.js";
import { TooltipProvider } from "../src/tooltip.js";
import { TruncatedText } from "../src/truncated-text.js";

it("Accio! keeps actions independent of dismissing notices", async () => {
  const dismiss = vi.fn(),
    action = vi.fn();
  render(
    <>
      <Badge>Internal</Badge>
      <Badge size="lg" variant="warning">
        Review
      </Badge>
      <Alert
        variant="destructive"
        title="Failed"
        action={
          <button type="button" onClick={action}>
            Retry
          </button>
        }
        dismissible
        onDismiss={dismiss}
      >
        Timed out
      </Alert>
      <Alert>Notice</Alert>
      <Banner>Maintenance</Banner>
    </>,
  );
  expect(screen.getByText("Review").className).toContain("bg-warning");
  const user = userEvent.setup();
  await user.click(screen.getByText("Retry"));
  expect(action).toHaveBeenCalledOnce();
  expect(screen.getByRole("alert").textContent).toContain("Timed out");
  await user.click(screen.getByLabelText("Dismiss"));
  expect(dismiss).toHaveBeenCalledOnce();
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.getByText("Maintenance").closest("[data-slot=banner]")).toBeTruthy();
});

it("Accio! announces measured and indeterminate progress", () => {
  const view = render(<Progress label="Sync" value={25} />);
  expect(screen.getByRole("progressbar", { name: "Sync" }).getAttribute("aria-valuenow")).toBe(
    "25",
  );
  view.rerender(<Progress value={null} aria-label="Waiting" />);
  expect(screen.getByRole("progressbar").hasAttribute("aria-valuenow")).toBe(false);
});

it("Accio! uses initials or a custom fallback and renders grouped avatars", () => {
  render(
    <AvatarGroup>
      <Avatar name="Hana Kim" />
      <Avatar name="Support" fallback="?" src="data:," />
    </AvatarGroup>,
  );
  expect(screen.getByRole("img", { name: "Hana Kim" }).textContent).toBe("HK");
  expect(screen.getByText("?")).toBeTruthy();
});

it("Accio! presents an empty state, retry and a result", async () => {
  const retry = vi.fn();
  render(
    <>
      <Empty title="Start" description="Create a project" />
      <ErrorState title="Offline" onRetry={retry} />
      <Result title="Saved" variant="success">
        Continue
      </Result>
    </>,
  );
  expect(screen.getByText("Create a project")).toBeTruthy();
  await userEvent.setup().click(screen.getByText("Try again"));
  expect(retry).toHaveBeenCalledOnce();
  expect(screen.getByText("Continue")).toBeTruthy();
});

it("Accio! skips inert controls and retains child state while busy", async () => {
  const view = render(
    <LoadingOverlay loading>
      <input defaultValue="Draft" />
    </LoadingOverlay>,
  );
  await userEvent.setup().tab();
  expect(document.activeElement).not.toBe(document.querySelector("input"));
  view.rerender(
    <LoadingOverlay loading={false}>
      <input defaultValue="Draft" />
    </LoadingOverlay>,
  );
  expect(screen.getByDisplayValue("Draft")).toBeTruthy();
  expect(screen.queryByRole("status")).toBeNull();
});

it("Accio! copies the original string, resets feedback and reports denied access", async () => {
  const result = vi.fn();
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValueOnce()
    .mockRejectedValueOnce(new Error("denied"));
  render(
    <TooltipProvider>
      <CopyButton value="full text" onCopyResult={result} />
    </TooltipProvider>,
  );
  const button = screen.getByRole("button", { name: "Copy" });
  fireEvent.click(button);
  await screen.findByLabelText("Copied");
  expect(write).toHaveBeenCalledWith("full text");
  expect(result).toHaveBeenCalledWith(true);
  fireEvent.click(button);
  await screen.findByLabelText("Copy failed");
  expect(result).toHaveBeenLastCalledWith(false);
  await screen.findByLabelText("Copy");
});

it("Accio! only shows the tooltip when content actually overflows and tracks resizes", async () => {
  const view = render(
    <TooltipProvider>
      <TruncatedText>Invoice</TruncatedText>
    </TooltipProvider>,
  );
  const node = screen.getByText("Invoice");
  expect(node.tabIndex).toBe(-1);
  node.style.cssText = "display:block;width:10px;white-space:nowrap;overflow:hidden";
  await waitFor(() => expect(node.tabIndex).toBe(0));
  await userEvent.setup().hover(node);
  expect((await screen.findByRole("tooltip")).textContent).toContain("Invoice");
  node.style.width = "300px";
  await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  view.rerender(
    <TooltipProvider>
      <TruncatedText lines={2}>Updated</TruncatedText>
    </TooltipProvider>,
  );
  const updated = screen.getByText("Updated");
  updated.style.cssText = "display:block;height:4px;overflow:hidden";
  await waitFor(() => expect(updated.tabIndex).toBe(0));
  act(() => {
    fireEvent.pointerUp(updated, { pointerType: "touch" });
  });
  expect(await screen.findByRole("tooltip")).toBeTruthy();
});

it("Accio! composes notices, empty states, a linked badge and keyboard shortcuts", async () => {
  const retry = vi.fn();
  render(
    <>
      <Alert variant="info" dismissible>
        <AlertTitle>Offline</AlertTitle>
        <AlertDescription>Check your connection</AlertDescription>
        <AlertAction>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </AlertAction>
      </Alert>
      <Empty>
        <EmptyHeader>
          <EmptyMedia>0</EmptyMedia>
          <EmptyTitle>Nothing here</EmptyTitle>
          <EmptyDescription>Start a search</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Badge variant="success" render={<a href="#search" />}>
            Search
          </Badge>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </EmptyContent>
      </Empty>
    </>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Retry" }));
  expect(retry).toHaveBeenCalledOnce();
  expect(screen.getByRole("status").textContent).toContain("Offline");
  await user.click(screen.getByLabelText("Dismiss"));
  expect(screen.queryByText("Offline")).toBeNull();
  const search = screen.getByRole("link", { name: "Search" });
  expect(search.getAttribute("href")).toBe("#search");
  expect(search.getAttribute("data-variant")).toBe("success");
  expect(screen.getByText("Ctrl").closest("[data-slot=kbd-group]")?.textContent).toBe("CtrlK");
  expect(
    screen.getByText("Nothing here").closest("[data-slot=empty-header]")?.textContent,
  ).toContain("Start a search");
});
