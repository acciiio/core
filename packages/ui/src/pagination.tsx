"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { cn } from "cn";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Button } from "./button.js";

interface PaginationProps {
  total: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  defaultPageSize?: number;
  pageSizes?: number[];
  onPageSizeChange?: (size: number) => void;
  className?: string;
}

export const Pagination = ({
  total,
  page,
  defaultPage = 1,
  onPageChange,
  pageSize,
  defaultPageSize = 10,
  pageSizes,
  onPageSizeChange,
  className,
}: PaginationProps) => {
  const [size, setSize] = useControllableValue(pageSize, defaultPageSize, onPageSizeChange);
  const [requested, setPage] = useControllableValue(page, defaultPage, onPageChange);
  const last = Math.max(1, Math.ceil(total / Math.max(1, size)));
  const current = Math.min(last, Math.max(1, requested));
  const pages = [
    ...new Set([1, current - 1, current, current + 1, last].filter((n) => n >= 1 && n <= last)),
  ];
  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      className={cn("flex flex-wrap items-center gap-1", className)}
    >
      <Button
        type="button"
        size="icon-sm"
        variant="outline"
        disabled={current === 1}
        aria-label="Previous page"
        onClick={() => setPage(current - 1)}
      >
        <ChevronLeftIcon />
      </Button>
      {pages.map((n, i) => (
        <span className="inline-flex items-center gap-1" key={n}>
          {n - pages[i - 1] > 1 && <span aria-hidden>…</span>}
          <Button
            type="button"
            size="sm"
            variant={n === current ? "default" : "ghost"}
            aria-current={n === current ? "page" : undefined}
            aria-label={`Page ${n}`}
            onClick={() => setPage(n)}
          >
            {n}
          </Button>
        </span>
      ))}
      <Button
        type="button"
        size="icon-sm"
        variant="outline"
        disabled={current === last}
        aria-label="Next page"
        onClick={() => setPage(current + 1)}
      >
        <ChevronRightIcon />
      </Button>
      {pageSizes && (
        <select
          aria-label="Items per page"
          value={size}
          className="ml-2 h-8 rounded-md border bg-background px-2 text-sm"
          onChange={(e) => {
            setSize(Number(e.target.value));
            setPage(1);
          }}
        >
          {[...new Set([size, ...pageSizes])]
            .sort((a, b) => a - b)
            .map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
        </select>
      )}
    </nav>
  );
};
