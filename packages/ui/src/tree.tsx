"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { cn } from "cn";
import { ChevronRightIcon, FileIcon, FolderIcon } from "lucide-react";
import { useState } from "react";

export interface TreeNode {
  value: string;
  label: string;
  children?: TreeNode[];
}

export interface TreeProps {
  label: string;
  nodes: TreeNode[];
  className?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
}

interface Row {
  node: TreeNode;
  level: number;
  parent?: string;
  position: number;
  count: number;
}

const visibleRows = (nodes: TreeNode[], open: Set<string>, level = 1, parent?: string): Row[] =>
  nodes.flatMap((node, i) => {
    const row = { node, level, parent, position: i + 1, count: nodes.length };
    return node.children && open.has(node.value)
      ? [row, ...visibleRows(node.children, open, level + 1, node.value)]
      : [row];
  });

/** Single selection with independent branch expansion. Use unique, nonempty values. */
export const Tree = ({
  label,
  nodes,
  className,
  value,
  defaultValue = "",
  onChange,
  expanded,
  defaultExpanded = [],
  onExpandedChange,
}: TreeProps) => {
  const [selected, select] = useControllableValue(value, defaultValue, onChange);
  const [branches, setBranches] = useControllableValue(expanded, defaultExpanded, onExpandedChange);
  const [focus, setFocus] = useState(selected);
  const open = new Set(branches);
  const rows = visibleRows(nodes, open);
  const active = rows.some((row) => row.node.value === focus) ? focus : rows[0]?.node.value;
  return (
    <div
      role="tree"
      data-slot="tree"
      aria-label={label}
      className={cn("grid gap-0.5 text-sm", className)}
    >
      {rows.map(({ node, level, parent, position, count }, index) => {
        const branch = Boolean(node.children?.length);
        const isOpen = open.has(node.value);
        const toggle = () =>
          setBranches(
            isOpen ? branches.filter((v) => v !== node.value) : [...branches, node.value],
          );
        return (
          <div
            key={node.value}
            role="treeitem"
            tabIndex={active === node.value ? 0 : -1}
            aria-selected={selected === node.value}
            aria-level={level}
            aria-posinset={position}
            aria-setsize={count}
            aria-expanded={branch ? isOpen : undefined}
            style={{ paddingInlineStart: 8 + 16 * (level - 1) }}
            className="flex min-w-0 cursor-default items-center gap-2 rounded-md py-1.5 pr-2 outline-none select-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-selected:bg-accent aria-selected:font-medium"
            onFocus={() => setFocus(node.value)}
            onClick={(event) => {
              event.currentTarget.focus();
              if (branch && (event.target as Element).closest("[data-disclosure]")) toggle();
              else select(node.value);
            }}
            onKeyDown={(event) => {
              let next = index;
              switch (event.key) {
                case "ArrowUp":
                  next--;
                  break;
                case "ArrowDown":
                  next++;
                  break;
                case "Home":
                  next = 0;
                  break;
                case "End":
                  next = rows.length - 1;
                  break;
                case "ArrowRight":
                  if (branch) {
                    if (isOpen) next++;
                    else toggle();
                  }
                  break;
                case "ArrowLeft":
                  if (branch && isOpen) toggle();
                  else if (parent) next = rows.findIndex((row) => row.node.value === parent);
                  break;
                case "Enter":
                case " ":
                  select(node.value);
                  break;
                default:
                  return;
              }
              event.preventDefault();
              const items = event.currentTarget.parentElement?.children;
              if (next !== index) (items?.[next] as HTMLElement | undefined)?.focus();
            }}
          >
            {branch ? (
              <>
                <span data-disclosure className="grid size-5 shrink-0 place-items-center">
                  <ChevronRightIcon
                    className={cn("size-4 transition-transform", isOpen && "rotate-90")}
                  />
                </span>
                <FolderIcon className="size-4 shrink-0" />
              </>
            ) : (
              <FileIcon className="ml-7 size-4 shrink-0" />
            )}
            <span className="truncate">{node.label}</span>
          </div>
        );
      })}
    </div>
  );
};
