import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../src/breadcrumb.js";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "../src/sidebar.js";
import { TooltipProvider } from "../src/tooltip.js";

it("Accio! announces only the current breadcrumb and keeps the parent navigable", () => {
  render(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Projects</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );
  expect(screen.getByRole("navigation", { name: "breadcrumb" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
  expect(screen.getByText("Projects").getAttribute("aria-current")).toBe("page");
});
const Status = () => {
  const { state, setOpen } = useSidebar();
  return (
    <button type="button" onClick={() => setOpen(true)}>
      {state}
    </button>
  );
};
it("Accio! collapses via trigger, rail and shortcuts and unregisters the listener", async () => {
  vi.stubGlobal("innerWidth", 1024);
  const { unmount } = render(
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <SidebarInput aria-label="Filter" />
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Create" />
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="View project" isActive>
                      Core
                    </SidebarMenuButton>
                    <SidebarMenuAction aria-label="Edit" />
                    <SidebarMenuBadge>3</SidebarMenuBadge>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="/lab">Lab</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenuSkeleton showIcon />
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger aria-label="Collapse" />
          <Status />
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>,
  );
  const user = userEvent.setup();
  expect(screen.getByRole("link", { name: "Lab" }).getAttribute("href")).toBe("/lab");
  expect(screen.getByText("Core").hasAttribute("data-active")).toBe(true);
  await user.click(screen.getByLabelText("Collapse"));
  expect(screen.getByText("collapsed")).toBeTruthy();
  await user.hover(screen.getByText("Core"));
  expect(await screen.findByText("View project")).toBeTruthy();
  await user.click(screen.getByLabelText("Toggle Sidebar"));
  expect(screen.getByText("expanded")).toBeTruthy();
  expect(fireEvent.keyDown(window, { key: "b" })).toBe(true);
  expect(fireEvent.keyDown(window, { key: "b", ctrlKey: true })).toBe(false);
  expect(screen.getByText("collapsed")).toBeTruthy();
  expect(fireEvent.keyDown(window, { key: "b", metaKey: true })).toBe(false);
  expect(screen.getByText("expanded")).toBeTruthy();
  unmount();
  expect(fireEvent.keyDown(window, { key: "b", ctrlKey: true })).toBe(true);
});
it("Accio! allows the parent to own open state and keeps a fixed sidebar visible", async () => {
  const change = vi.fn();
  render(
    <SidebarProvider open={false} onOpenChange={change}>
      <Sidebar collapsible="none">
        <SidebarMenuButton>Fixed</SidebarMenuButton>
      </Sidebar>
      <Status />
    </SidebarProvider>,
  );
  await userEvent.click(screen.getByText("collapsed"));
  expect(change).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.getByText("collapsed")).toBeTruthy();
  expect(screen.getByText("Fixed")).toBeTruthy();
});
it("Accio! uses a dismissible mobile sheet without toggling the desktop state", async () => {
  vi.stubGlobal("innerWidth", 375);
  const onOpenChange = vi.fn();
  render(
    <SidebarProvider onOpenChange={onOpenChange}>
      <Sidebar>Mobile navigation</Sidebar>
      <SidebarTrigger />
    </SidebarProvider>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Toggle Sidebar" }));
  expect((await screen.findByRole("dialog", { name: "Sidebar" })).textContent).toContain(
    "Mobile navigation",
  );
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(onOpenChange).not.toHaveBeenCalled();
});
