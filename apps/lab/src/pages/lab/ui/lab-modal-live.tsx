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
      title="화주 검색"
      description="입력한 이름으로 주문을 검색합니다."
      position="top-right"
      className="sm:max-w-sm"
      footer={<Button onClick={() => modal.close(undefined)}>닫기</Button>}
    >
      <Field>
        <FieldLabel htmlFor="lab-modal-keyword">화주</FieldLabel>
        <Input
          id="lab-modal-keyword"
          value={keyword}
          onChange={(event) => handleChange(event.target.value)}
        />
        <FieldDescription>화주명 입력</FieldDescription>
      </Field>
    </ModalLayout>
  );
};

export const LabModalLive = () => {
  const [keyword, setKeyword] = useState("");
  const filtered = LAB_ORDERS.filter((order) => order.customer.includes(keyword));

  const handleOpen = () => {
    openModal(() => <FilterPanel initialKeyword={keyword} onKeywordChange={setKeyword} />);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handleOpen}>
          화주 검색
        </Button>
        <span className="text-sm text-muted-foreground">
          검색어: <span className="font-medium text-foreground">{keyword || "-"}</span> ·{" "}
          {filtered.length}건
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
            일치하는 주문이 없습니다.
          </li>
        )}
      </ul>
    </div>
  );
};
