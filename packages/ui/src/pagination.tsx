"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { cn } from "cn";
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";

import { Button, buttonVariants } from "./button.js";
import { SelectContent, SelectItem, SelectRoot, SelectTrigger, SelectValue } from "./select.js";

// Ours: PaginationRoot is the composable nav. Pagination also handles page numbers and page size.
type PaginationRootProps = React.ComponentProps<"nav">;
export const PaginationRoot = ({ className, ...props }: PaginationRootProps) => {
  return (
    <nav
      aria-label="Pagination"
      data-slot="pagination"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
};

type PaginationContentProps = React.ComponentProps<"ul">;
export const PaginationContent = ({ className, ...props }: PaginationContentProps) => {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
};

type PaginationItemProps = React.ComponentProps<"li">;
export const PaginationItem = ({ ...props }: PaginationItemProps) => {
  return <li data-slot="pagination-item" {...props} />;
};

type PaginationLinkProps = React.ComponentProps<"a"> &
  Pick<React.ComponentProps<typeof Button>, "size"> & { isActive?: boolean };
export const PaginationLink = ({
  className,
  isActive,
  size = "icon-sm",
  ...props
}: PaginationLinkProps) => (
  <a
    data-slot="pagination-link"
    aria-current={isActive ? "page" : undefined}
    data-active={isActive}
    className={cn(buttonVariants({ variant: isActive ? "outline" : "ghost", size }), className)}
    {...props}
  />
);
type PaginationDirectionProps = PaginationLinkProps & { text?: string };
export const PaginationPrevious = ({ text = "Previous", ...props }: PaginationDirectionProps) => (
  <PaginationLink aria-label="Previous page" size="sm" {...props}>
    <ChevronLeftIcon className="rtl:rotate-180" />
    {text && <span className="hidden sm:inline">{text}</span>}
  </PaginationLink>
);
export const PaginationNext = ({ text = "Next", ...props }: PaginationDirectionProps) => (
  <PaginationLink aria-label="Next page" size="sm" {...props}>
    {text && <span className="hidden sm:inline">{text}</span>}
    <ChevronRightIcon className="rtl:rotate-180" />
  </PaginationLink>
);
type PaginationEllipsisProps = React.ComponentProps<"span">;
export const PaginationEllipsis = ({ className, ...props }: PaginationEllipsisProps) => (
  <span
    data-slot="pagination-ellipsis"
    aria-hidden
    className={cn("flex size-6 items-center justify-center", className)}
    {...props}
  >
    <MoreHorizontalIcon className="size-4" />
  </span>
);

interface PaginationProps {
  getPageHref?: (page: number, pageSize: number) => string;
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
  getPageHref,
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
    <PaginationRoot className={className}>
      <PaginationContent>
        <PaginationItem>
          {getPageHref && current > 1 ? (
            <PaginationPrevious text="" size="icon-sm" href={getPageHref(current - 1, size)} />
          ) : (
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              disabled={current === 1}
              aria-label="Previous page"
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeftIcon className="rtl:rotate-180" />
            </Button>
          )}
        </PaginationItem>
        {pages.map((n, i) => (
          <PaginationItem className="inline-flex items-center gap-1" key={n}>
            {n - pages[i - 1] > 1 && <PaginationEllipsis />}
            {getPageHref ? (
              <PaginationLink
                size="sm"
                href={getPageHref(n, size)}
                isActive={n === current}
                aria-label={`Page ${n}`}
              >
                {n}
              </PaginationLink>
            ) : (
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
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          {getPageHref && current < last ? (
            <PaginationNext text="" size="icon-sm" href={getPageHref(current + 1, size)} />
          ) : (
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              disabled={current === last}
              aria-label="Next page"
              onClick={() => setPage(current + 1)}
            >
              <ChevronRightIcon className="rtl:rotate-180" />
            </Button>
          )}
        </PaginationItem>
      </PaginationContent>
      {pageSizes && (
        <SelectRoot
          value={size}
          onValueChange={(next) => {
            if (next === null) return;
            setSize(next);
            setPage(1);
          }}
        >
          <SelectTrigger size="sm" aria-label="Items per page" className="ml-2">
            <SelectValue>{size} / page</SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {[...new Set([size, ...pageSizes])]
              .sort((a, b) => a - b)
              .map((n) => (
                <SelectItem key={n} value={n}>
                  {n} / page
                </SelectItem>
              ))}
          </SelectContent>
        </SelectRoot>
      )}
    </PaginationRoot>
  );
};
