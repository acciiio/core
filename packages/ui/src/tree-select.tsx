"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { ChevronDownIcon } from "lucide-react";
import { useMemo, useRef, useState } from "react";

import { Button } from "./button.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { Tree, type TreeNode, type TreeProps } from "./tree.js";
import { useFormReset } from "./use-input-reset.js";

interface TreeSelectProps extends TreeProps {
  name?: string;
  disabled?: boolean;
  placeholder?: string;
}

interface Entry {
  node: TreeNode;
  parent?: Entry;
}

// Index only as far as the requested node. Later selections resume the same traversal.
const createTreeLookup = (nodes: TreeNode[]) => {
  const index = new Map<string, Entry>();
  const stack: { nodes: TreeNode[]; next: number; parent?: Entry }[] = [{ nodes, next: 0 }];
  return (value: string) => {
    let entry = index.get(value);
    while (!entry && stack.length) {
      const frame = stack[stack.length - 1];
      const node = frame.nodes[frame.next++];
      if (!node) {
        stack.pop();
        continue;
      }
      const current = { node, parent: frame.parent };
      index.set(node.value, current);
      if (node.children?.length) stack.push({ nodes: node.children, next: 0, parent: current });
      if (node.value === value) entry = current;
    }
    const path: TreeNode[] = [];
    while (entry) {
      path.push(entry.node);
      entry = entry.parent;
    }
    return path.reverse();
  };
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
  const container = useRef<HTMLDivElement>(null);
  useFormReset(container, () => {
    setOpen(false);
    if (value === undefined && selected !== defaultValue) select(defaultValue);
  });
  const lookup = useMemo(() => createTreeLookup(props.nodes), [props.nodes]);
  const path = useMemo(() => (selected ? lookup(selected) : []), [lookup, selected]);
  const ancestors = useMemo(() => path.slice(0, -1).map((item) => item.value), [path]);
  const text = path.at(-1)?.label ?? placeholder;
  return (
    <div ref={container} className={className} data-slot="tree-select">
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
            defaultExpanded={ancestors}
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
