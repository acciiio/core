import { Button } from "@acciiio/ui/button";
import { ModalButton, ModalLayout, openModal } from "@acciiio/ui/modal";
import { toast } from "@acciiio/ui/toast";
import { useState } from "react";

import { wait } from "../lib/wait";

const failSettlement = async () => {
  await wait(1200);
  toast.add({ title: "Settlement failed", type: "error", description: "Try again in a moment." });
  throw new Error("settle failed");
};

export const LabModalBasics = () => {
  const [result, setResult] = useState("-");

  const show = (label: string, value: unknown) => setResult(`${label}: ${JSON.stringify(value)}`);

  const handleAlert = async () => {
    await openModal(() => (
      <ModalLayout
        title="Dispatch confirmed"
        description="The driver has been notified."
        footer={<ModalButton data-autofocus>OK</ModalButton>}
      />
    ));
    show("Notifications", "Closed");
  };

  // A question: alertdialog (outside clicks do not close it), focus on Cancel.
  const handleQuestion = async (isDestructive: boolean) => {
    const isConfirmed = await openModal<boolean>(
      () => (
        <ModalLayout
          title={isDestructive ? "Delete this order?" : "Confirm dispatch?"}
          description={isDestructive ? "This action cannot be undone." : undefined}
          showCloseButton={false}
          footer={
            <>
              <ModalButton variant="outline" data-autofocus>
                Cancel
              </ModalButton>
              <ModalButton variant={isDestructive ? "destructive" : "default"} value>
                {isDestructive ? "Delete" : "Confirm"}
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    show(isDestructive ? "Delete" : "Confirm", isConfirmed);
  };

  const handlePending = async (shouldFail: boolean) => {
    const isSettled = await openModal<boolean>(
      () => (
        <ModalLayout
          title="Settle the freight charge?"
          description={
            shouldFail
              ? "The dialog stays open if settlement fails."
              : "You cannot close the dialog during settlement."
          }
          showCloseButton={false}
          footer={
            <>
              <ModalButton variant="outline" data-autofocus>
                Cancel
              </ModalButton>
              <ModalButton value onClick={shouldFail ? failSettlement : () => wait(1200)}>
                Settle
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    show("Settle", isSettled);
  };

  const handleStretch = async () => {
    const isAccepted = await openModal<boolean>(() => (
      <ModalLayout
        title="New dispatch request"
        description="Seoul → Busan · 5-ton wing van"
        position="bottom-center"
        showCloseButton={false}
        // 5:5, edge to edge: plain Tailwind on the footer.
        classNames={{ footer: "*:flex-1" }}
        footer={
          <>
            <ModalButton variant="outline">Decline</ModalButton>
            <ModalButton value data-autofocus>
              Accept
            </ModalButton>
          </>
        }
      />
    ));
    show("Request dispatch", isAccepted);
  };

  const handleThreeButtons = async () => {
    const choice = await openModal<"save" | "discard">(
      () => (
        <ModalLayout
          title="Save changes?"
          showCloseButton={false}
          classNames={{ footer: "sm:*:first:mr-auto" }}
          footer={
            <>
              <ModalButton variant="ghost" value="discard">
                Don't save
              </ModalButton>
              <ModalButton variant="outline" data-autofocus>
                Cancel
              </ModalButton>
              <ModalButton value="save" onClick={() => wait(800)}>
                Save
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    show("Save changes", choice ?? "Cancel");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={handleAlert}>
          Dispatch notification
        </Button>
        <Button variant="outline" onClick={() => handleQuestion(false)}>
          Confirm dispatch
        </Button>
        <Button variant="outline" onClick={() => handleQuestion(true)}>
          Delete order
        </Button>
        <Button variant="outline" onClick={() => handlePending(false)}>
          Successful settlement
        </Button>
        <Button variant="outline" onClick={() => handlePending(true)}>
          Failed settlement
        </Button>
        <Button variant="outline" onClick={handleStretch}>
          Accept or decline dispatch
        </Button>
        <Button variant="outline" onClick={handleThreeButtons}>
          Confirm whether to save
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Result <span className="font-medium text-foreground">{result}</span>
      </p>
    </div>
  );
};
