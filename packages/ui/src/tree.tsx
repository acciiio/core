"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { useVirtualizer } from "@tanstack/react-virtual";
import { cn } from "cn";
import { ChevronRightIcon, FileIcon, FolderIcon } from "lucide-react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";

import { rangeWithActive, VIRTUAL_LIST_THRESHOLD } from "./virtual-list.js";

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
  parent?: number;
  position: number;
  count: number;
}

const visibleRows = (nodes: TreeNode[], open: Set<string>) => {
  const rows: Row[] = [];
  const visit = (siblings: TreeNode[], level: number, parent?: number) => {
    siblings.forEach((node, index) => {
      const rowIndex = rows.length;
      rows.push({ node, level, parent, position: index + 1, count: siblings.length });
      if (node.children && open.has(node.value)) visit(node.children, level + 1, rowIndex);
    });
  };
  visit(nodes, 1);
  return rows;
};

const FILE_ICON = <FileIcon className="ml-7 size-4 shrink-0" />;
const FOLDER_ICON = <FolderIcon className="size-4 shrink-0" />;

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
  const open = useMemo(() => new Set(branches), [branches]);
  const rows = useMemo(() => visibleRows(nodes, open), [nodes, open]);
  const active = useMemo(() => {
    const index = rows.findIndex((row) => row.node.value === focus);
    return Math.max(0, index);
  }, [rows, focus]);
  const viewport = useRef<HTMLDivElement>(null);
  const activeRow = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const virtual = rows.length >= VIRTUAL_LIST_THRESHOLD;
  const list = useVirtualizer({
    enabled: virtual,
    count: rows.length,
    getScrollElement: () => viewport.current,
    initialRect: { width: 0, height: 256 },
    estimateSize: () => 34, // 32px row and a 2px gap
    overscan: 4,
    rangeExtractor: (range) => rangeWithActive(range, active),
  });
  // Home and End can target rows that were outside the mounted range.
  useLayoutEffect(() => {
    if (moveFocus.current) {
      activeRow.current?.focus();
      moveFocus.current = false;
    }
  });
  const rowClassName = cn(
    virtual && "absolute inset-x-0 h-[32px]",
    "flex min-w-0 cursor-pointer items-center gap-2 rounded-md py-1.5 pr-2 outline-none select-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-selected:bg-accent aria-selected:font-medium",
  );

  const renderRow = (index: number, top?: number) => {
    const { node, level, parent, position, count } = rows[index];
    const branch = Boolean(node.children?.length);
    const isOpen = open.has(node.value);
    const toggle = () =>
      setBranches(isOpen ? branches.filter((v) => v !== node.value) : [...branches, node.value]);
    return (
      <div
        key={node.value}
        role="treeitem"
        ref={index === active ? activeRow : undefined}
        tabIndex={index === active ? 0 : -1}
        aria-selected={selected === node.value}
        aria-level={level}
        aria-posinset={position}
        aria-setsize={count}
        aria-expanded={branch ? isOpen : undefined}
        style={{ paddingInlineStart: 8 + 16 * (level - 1), top }}
        className={rowClassName}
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
              else if (parent !== undefined) next = parent;
              break;
            case "Enter":
            case " ":
              select(node.value);
              break;
            default:
              return;
          }
          event.preventDefault();
          if (next !== index && rows[next]) {
            moveFocus.current = true;
            setFocus(rows[next].node.value);
          }
        }}
      >
        {branch ? (
          <>
            <span data-disclosure className="grid size-5 shrink-0 place-items-center">
              <ChevronRightIcon
                className={cn("size-4 transition-transform", isOpen && "rotate-90")}
              />
            </span>
            {FOLDER_ICON}
          </>
        ) : (
          FILE_ICON
        )}
        <span className="truncate">{node.label}</span>
      </div>
    );
  };
  return (
    <div
      ref={viewport}
      role="tree"
      data-slot="tree"
      aria-label={label}
      className={cn("text-sm", virtual && "max-h-64 overflow-y-auto", className)}
    >
      <div
        className={virtual ? "relative" : "grid gap-0.5"}
        style={virtual ? { height: list.getTotalSize() } : undefined}
      >
        {virtual
          ? list.getVirtualItems().map((item) => renderRow(item.index, item.start))
          : rows.map((_, index) => renderRow(index))}
      </div>
    </div>
  );
};
