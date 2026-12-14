"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@acciiio/ui/tabs";

export const LabExampleTabs = () => {
  return (
    <div className="grid gap-6">
      {(["default", "line"] as const).map((variant) => (
        <Tabs
          key={variant}
          orientation={variant === "default" ? "horizontal" : "vertical"}
          defaultValue="general"
        >
          <TabsList variant={variant} aria-label="Settings">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="general">Account details</TabsContent>
          <TabsContent value="billing">Payment methods</TabsContent>
        </Tabs>
      ))}
    </div>
  );
};
