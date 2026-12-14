"use client";

import { Alert } from "@acciiio/ui/alert";
import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";

export const LabExampleAlert = () => {
  return (
    <div className="grid gap-3">
      <Alert variant="success" title="Published">
        Your project is live.
      </Alert>
      <Alert
        variant="warning"
        title="Storage almost full"
        dismissible
        action={
          <Button variant="outline" size="sm" onClick={() => toast("Opening storage")}>
            Manage storage
          </Button>
        }
      >
        You have 2 GB left.
      </Alert>
      <Alert variant="destructive" title="Upload interrupted">
        Check your connection and try again.
      </Alert>
    </div>
  );
};
