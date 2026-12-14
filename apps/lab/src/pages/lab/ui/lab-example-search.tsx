"use client";

import { SearchInput } from "@acciiio/ui/search-input";
import { toast } from "@acciiio/ui/sonner";

export const LabExampleSearch = () => {
  return (
    <SearchInput
      placeholder="Find orders"
      aria-label="Find orders"
      onSearch={(query) => toast(`Search: ${query}`)}
    />
  );
};
