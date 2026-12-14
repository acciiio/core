"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { ChevronDownIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "./button.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { Tree, type TreeNode, type TreeProps } from "./tree.js";

interface TreeSelectProps extends TreeProps {
  name?: string;
  disabled?: boolean;
  placeholder?: string;
}

const pathTo = (nodes: TreeNode[], value: string): TreeNode[] => {
  for (const node of nodes) {
    if (node.value === value) return [node];
    const path = node.children && pathTo(node.children, value);
    if (path?.length) return [node, ...path];
  }
  return [];
};

export const TreeSelect = ({
  name,
  disabled,
  placeholder = "Choose an item",
  value,
  defaultValue = "",
  onChange,
  className,
  ...props
}: TreeSelectProps) => {
  const [selected, select] = useControllableValue(value, defaultValue, onChange);
  const [open, setOpen] = useState(false);
  const path = useMemo(
    () => (selected ? pathTo(props.nodes, selected) : []),
    [props.nodes, selected],
  );
  const text = path.at(-1)?.label ?? placeholder;
  return (
    <div className={className} data-slot="tree-select">
      {name && <input type="hidden" disabled={disabled} name={name} value={selected} />}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          disabled={disabled}
          render={<Button type="button" variant="outline" className="w-full justify-between" />}
          aria-label={`${props.label}: ${text}`}
        >
          <span className="truncate">{text}</span>
          <ChevronDownIcon />
        </PopoverTrigger>
        <PopoverContent align="start" className="max-h-72 w-(--anchor-width) overflow-auto p-1">
          <Tree
            defaultExpanded={path.slice(0, -1).map((item) => item.value)}
            {...props}
            value={selected}
            onChange={(next) => {
              select(next);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
