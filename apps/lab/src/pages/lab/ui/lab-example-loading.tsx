"use client";

import { Button } from "@acciiio/ui/button";
import { LoadingOverlay } from "@acciiio/ui/loading-overlay";
import { toast } from "@acciiio/ui/toast";
import { useState } from "react";

export const LabExampleLoading = () => {
  const [loading, setLoading] = useState(true);
  return (
    <div className="grid justify-items-start gap-4">
      <Button variant="outline" onClick={() => setLoading(!loading)}>
        Toggle loading
      </Button>
      <LoadingOverlay loading={loading} className="w-full rounded-lg border">
        <div className="p-6">
          <Button onClick={() => toast.add({ title: "Saved" })}>Save draft</Button>
        </div>
      </LoadingOverlay>
    </div>
  );
};
