"use client";

import { ModalButton } from "./modal-button.js";
import { useModalDismissGuard } from "./modal-context.js";
import { ModalLayout } from "./modal-layout.js";
import { openModal } from "./modal-store.js";

const askDiscard = async () => {
  const isDiscarded = await openModal<boolean>(
    () => (
      <ModalLayout
        title="Discard unsaved changes?"
        description="Your changes will be lost."
        showCloseButton={false}
        footer={
          <>
            <ModalButton variant="outline" data-autofocus>
              Keep editing
            </ModalButton>
            <ModalButton variant="destructive" value>
              Close
            </ModalButton>
          </>
        }
      />
    ),
    { role: "alertdialog" },
  );
  return isDiscarded === true;
};

/** Asks "Discard unsaved changes?" before dismissing while `isDirty`; for forms in modals. */
export const useModalDiscardGuard = (isDirty: boolean) => {
  useModalDismissGuard(isDirty ? askDiscard : null);
};
