"use client";

import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";
import { Spinner } from "@acciiio/ui/spinner";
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
    <Button disabled={isSending} aria-busy={isSending} onClick={handleSend}>
      {isSending ? <Spinner data-icon="inline-start" /> : <SendIcon data-icon="inline-start" />}
      {isSending ? "Sending" : "Request dispatch"}
    </Button>
  );
};
