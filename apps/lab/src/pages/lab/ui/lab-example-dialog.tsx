"use client";

import { Button } from "@acciiio/ui/button";
import { ModalLayout, openModal } from "@acciiio/ui/modal";

export const LabExampleDialog = () => {
  const show = (mode: true | "mobile") =>
    openModal(({ dismiss }) => (
      <ModalLayout
        fullScreen={mode}
        title="Review deliveries"
        footer={<Button onClick={dismiss}>Done</Button>}
      >
        {Array.from({ length: 50 }, (_, i) => i + 1).map((n) => (
          <p key={n}>Delivery {n}</p>
        ))}
      </ModalLayout>
    ));
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => show(true)}>Full screen</Button>
      <Button variant="outline" onClick={() => show("mobile")}>
        Mobile only
      </Button>
    </div>
  );
};
