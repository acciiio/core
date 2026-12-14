"use client";

import { Button } from "@acciiio/ui/button";
import { ErrorState } from "@acciiio/ui/error-state";
import { Result } from "@acciiio/ui/result";
import { useState } from "react";

export const LabExampleError = () => {
  const [failed, setFailed] = useState(true);
  return failed ? (
    <ErrorState
      title="Connection lost"
      description="The report was not saved."
      onRetry={() => setFailed(false)}
    />
  ) : (
    <Result variant="success" title="Report saved">
      <Button variant="outline" onClick={() => setFailed(true)}>
        Reset demo
      </Button>
    </Result>
  );
};
