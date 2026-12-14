"use client";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@acciiio/ui/alert";
import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/toast";

export const LabExampleAlert = () => {
  return (
    <div className="grid gap-3">
      <Alert variant="success" title="Published">
        Your project is live.
      </Alert>
      <Alert variant="warning" dismissible>
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>You have 2 GB left.</AlertDescription>
        <AlertAction>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.add({ title: "Opening storage" })}
          >
            Manage storage
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive" title="Upload interrupted">
        Check your connection and try again.
      </Alert>
    </div>
  );
};
