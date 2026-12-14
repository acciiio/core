"use client";

import { ContextMenu as Primitive } from "@base-ui/react/context-menu";

import { DropdownMenuPopup } from "./dropdown-menu.js";

export const ContextMenu = Primitive.Root;

export const ContextMenuTrigger = Primitive.Trigger;

export const ContextMenuContent = (props: Primitive.Popup.Props) => (
  <Primitive.Portal>
    <Primitive.Positioner className="z-50">
      <DropdownMenuPopup {...props} />
    </Primitive.Positioner>
  </Primitive.Portal>
);
export {
  DropdownMenuCheckboxItem as ContextMenuCheckboxItem,
  DropdownMenuContent as ContextMenuSubContent,
  DropdownMenuItem as ContextMenuItem,
  DropdownMenuRadioGroup as ContextMenuRadioGroup,
  DropdownMenuRadioItem as ContextMenuRadioItem,
  DropdownMenuSeparator as ContextMenuSeparator,
  DropdownMenuSub as ContextMenuSub,
  DropdownMenuSubTrigger as ContextMenuSubTrigger,
} from "./dropdown-menu.js";
