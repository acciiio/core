"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@acciiio/ui/accordion";

export const LabExampleAccordion = () => {
  return (
    <Accordion multiple defaultValue={["shipping"]}>
      <AccordionItem value="shipping">
        <AccordionTrigger>When will it arrive?</AccordionTrigger>
        <AccordionContent>In two to four business days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>Returns are accepted for 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
