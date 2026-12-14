"use client";

import { Pagination } from "@acciiio/ui/pagination";

export const LabExamplePagination = () => {
  return <Pagination total={420} pageSizes={[10, 20, 50]} defaultPage={4} />;
};
