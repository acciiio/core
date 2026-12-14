"use client";

import { Button } from "@acciiio/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@acciiio/ui/dropdown-menu";
import { Kbd } from "@acciiio/ui/kbd";
import { toast } from "@acciiio/ui/toast";

export const LabExampleDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => toast.add({ title: "New document" })}>
          New <Kbd className="ml-auto">N</Kbd>
        </DropdownMenuItem>
        <DropdownMenuCheckboxItem defaultChecked closeOnClick={false}>
          Show labels
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="list">
          <DropdownMenuRadioItem value="list">List</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="grid">Grid</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
          <DropdownMenuContent side="right">
            <DropdownMenuItem onClick={() => toast.add({ title: "CSV selected" })}>
              CSV
            </DropdownMenuItem>
            <DropdownMenuItem disabled>PDF</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
