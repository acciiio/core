"use client";

import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";
import { SendIcon } from "lucide-react";
import { useState } from "react";

const sendDispatch = () => new Promise((resolve) => setTimeout(resolve, 1500));

export const LabButtonAsync = () => {
  const [isSending, setIsSending] = useState(false);

  const handleSend = async () => {
    setIsSending(true);
    try {
      await sendDispatch();
      toast.success("Dispatch request sent");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Button loading={isSending} loadingText="Sending" onClick={handleSend}>
      <SendIcon data-icon="inline-start" /> Request dispatch
    </Button>
  );
};
