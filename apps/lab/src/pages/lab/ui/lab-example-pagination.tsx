"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationRoot,
} from "@acciiio/ui/pagination";

export const LabExamplePagination = () => {
  return (
    <div className="grid gap-4">
      <Pagination total={420} pageSizes={[10, 20, 50]} defaultPage={4} />
      <PaginationRoot aria-label="Example sections">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#steps" text="Steps" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink size="sm" href="#pagination" isActive>
              Pagination
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#tabs" text="Tabs" />
          </PaginationItem>
        </PaginationContent>
      </PaginationRoot>
    </div>
  );
};
