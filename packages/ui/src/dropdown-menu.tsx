"use client";

import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { CheckIcon, ChevronRightIcon } from "lucide-react";

export const DropdownMenu = Menu.Root;

export const DropdownMenuTrigger = Menu.Trigger;

export const DropdownMenuSub = Menu.SubmenuRoot;

export const DropdownMenuRadioGroup = Menu.RadioGroup;

const ITEM =
  "flex cursor-pointer data-disabled:cursor-not-allowed select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 [&_svg]:size-4";

export const DropdownMenuPopup = ({ className, ...props }: Menu.Popup.Props) => (
  <Menu.Popup
    data-slot="menu-popup"
    className={cn(
      "max-h-[var(--available-height)] min-w-40 overflow-y-auto rounded-lg border bg-popover p-1 text-popover-foreground shadow-md outline-none",
      className,
    )}
    {...props}
  />
);

type MenuContentProps = Menu.Popup.Props &
  Pick<Menu.Positioner.Props, "align" | "side" | "sideOffset">;

export const DropdownMenuContent = ({
  align = "start",
  side,
  sideOffset = 4,
  ...props
}: MenuContentProps) => (
  <Menu.Portal>
    <Menu.Positioner className="z-50" align={align} side={side} sideOffset={sideOffset}>
      <DropdownMenuPopup {...props} />
    </Menu.Positioner>
  </Menu.Portal>
);

export const DropdownMenuItem = ({ className, ...props }: Menu.Item.Props) => (
  <Menu.Item className={cn(ITEM, className)} {...props} />
);

export const DropdownMenuSeparator = ({ className, ...props }: Menu.Separator.Props) => (
  <Menu.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
);

export const DropdownMenuSubTrigger = ({
  className,
  children,
  ...props
}: Menu.SubmenuTrigger.Props) => (
  <Menu.SubmenuTrigger className={cn(ITEM, className)} {...props}>
    {children}
    <ChevronRightIcon className="ml-auto" />
  </Menu.SubmenuTrigger>
);

export const DropdownMenuCheckboxItem = ({
  className,
  children,
  ...props
}: Menu.CheckboxItem.Props) => (
  <Menu.CheckboxItem className={cn(ITEM, className)} {...props}>
    {children}
    <Menu.CheckboxItemIndicator className="ml-auto">
      <CheckIcon />
    </Menu.CheckboxItemIndicator>
  </Menu.CheckboxItem>
);

export const DropdownMenuRadioItem = ({ className, children, ...props }: Menu.RadioItem.Props) => (
  <Menu.RadioItem className={cn(ITEM, className)} {...props}>
    {children}
    <Menu.RadioItemIndicator className="ml-auto">
      <CheckIcon />
    </Menu.RadioItemIndicator>
  </Menu.RadioItem>
);
