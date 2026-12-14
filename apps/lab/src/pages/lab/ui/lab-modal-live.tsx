import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import { ModalLayout, openModal, useModal } from "@acciiio/ui/modal";
import { useState } from "react";

import { LAB_ORDERS } from "../config/lab-modal-options";

interface FilterPanelProps {
  initialKeyword: string;
  onKeywordChange: (keyword: string) => void;
}

// Passing a setter works while the modal is open: every keystroke updates the page behind it.
// Passing a value only gives the value at the time it opened, so the panel keeps its own copy.
const FilterPanel = ({ initialKeyword, onKeywordChange }: FilterPanelProps) => {
  const modal = useModal();
  const [keyword, setKeyword] = useState(initialKeyword);

  const handleChange = (nextKeyword: string) => {
    setKeyword(nextKeyword);
    onKeywordChange(nextKeyword);
  };

  return (
    <ModalLayout
      title="Search shippers"
      description="Find orders by shipper name."
      position="top-right"
      className="sm:max-w-sm"
      footer={<Button onClick={() => modal.close(undefined)}>Close</Button>}
    >
      <Field>
        <FieldLabel htmlFor="lab-modal-keyword">Shipper</FieldLabel>
        <Input
          id="lab-modal-keyword"
          value={keyword}
          onChange={(event) => handleChange(event.target.value)}
        />
        <FieldDescription>Enter a shipper name</FieldDescription>
      </Field>
    </ModalLayout>
  );
};

export const LabModalLive = () => {
  const [keyword, setKeyword] = useState("");
  const query = keyword.toLowerCase();
  const filtered = LAB_ORDERS.filter((order) => order.customer.toLowerCase().includes(query));

  const handleOpen = () => {
    openModal(() => <FilterPanel initialKeyword={keyword} onKeywordChange={setKeyword} />);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handleOpen}>
          Search shippers
        </Button>
        <span className="text-sm text-muted-foreground">
          Search term <span className="font-medium text-foreground">{keyword || "-"}</span> ·{" "}
          Matches {filtered.length}
        </span>
      </div>
      <ul className="divide-y rounded-md border">
        {filtered.map((order) => (
          <li key={order.id} className="flex gap-3 px-4 py-2 text-sm">
            <span className="font-medium">{order.id}</span>
            <span>{order.customer}</span>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-muted-foreground">
            No matching orders.
          </li>
        )}
      </ul>
    </div>
  );
};
