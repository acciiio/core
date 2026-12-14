import { z } from "zod";

export const labCheckboxFormSchema = z.object({
  // Starts as `false`, so the input type stays boolean and only `true` passes.
  agree: z.boolean().pipe(z.literal(true, { error: "You must agree to the terms." })),
  channels: z.array(z.string()).min(1, "Select at least one notification method."),
  cargo: z.array(z.string()),
  saveAsDefault: z.boolean(),
});

export type LabCheckboxFormValues = z.output<typeof labCheckboxFormSchema>;
