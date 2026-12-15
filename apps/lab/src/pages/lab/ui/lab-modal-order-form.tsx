import { Button } from "@acciiio/ui/button";
import { Checkbox } from "@acciiio/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import {
  ModalButton,
  ModalLayout,
  openModal,
  useModal,
  useModalDiscardGuard,
} from "@acciiio/ui/modal";
import { NumberInput } from "@acciiio/ui/number-input";
import { Spinner } from "@acciiio/ui/spinner";
import { Textarea } from "@acciiio/ui/textarea";
import { toast } from "@acciiio/ui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import type { LabOrder } from "../config/lab-modal-options";
import { wait } from "../lib/wait";
import { type LabModalOrderValues, labModalOrderSchema } from "../model/lab-modal-order-schema";

export type LabOrderFormResult =
  { type: "saved"; values: LabModalOrderValues } | { type: "deleted" };

interface LabModalOrderFormProps {
  /** The order to edit; a new order when absent. */
  order?: LabOrder;
}

const FORM_ID = "lab-modal-order-form";
// The content of a modal is a plain component: it owns its form state, sends the data itself,
// and hands the result back with close(). The page that opened it gets the result from await.
export const LabModalOrderForm = ({ order }: LabModalOrderFormProps) => {
  const modal = useModal<LabOrderFormResult>();
  const [shouldFail, setShouldFail] = useState(false);
  const form = useForm({
    resolver: zodResolver(labModalOrderSchema),
    defaultValues: {
      customer: order?.customer ?? "",
      quantity: order?.quantity ?? null,
      memo: order?.memo ?? "",
    },
  });
  const { isDirty, isSubmitting } = form.formState;

  // Esc, outside click, ✕, or Cancel with unsaved input asks before closing.
  useModalDiscardGuard(isDirty);

  const handleSave = async (values: LabModalOrderValues) => {
    await wait(800); // Stands in for the save API call.
    if (shouldFail) {
      toast.add({
        title: "Save failed",
        type: "error",
        description: "Your input has been preserved.",
      });
      return;
    }
    modal.close({ type: "saved", values });
  };

  const handleDelete = async () => {
    // A question on top of this modal.
    const isConfirmed = await openModal<boolean>(
      () => (
        <ModalLayout
          title="Delete this order?"
          description={`${order?.id} · This action cannot be undone.`}
          showCloseButton={false}
          footer={
            <>
              <ModalButton variant="outline" data-autofocus>
                Cancel
              </ModalButton>
              <ModalButton variant="destructive" value onClick={() => wait(600)}>
                Delete
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    if (isConfirmed) {
      modal.close({ type: "deleted" });
    }
  };

  return (
    <ModalLayout
      title={order ? `Edit ${order.id}` : "Add order"}
      description="Closing with unsaved changes prompts you to confirm."
      // The delete button sits on the left, the rest on the right.
      classNames={{ footer: "sm:*:first:mr-auto" }}
      footer={
        <>
          {order && (
            <Button variant="destructive" disabled={isSubmitting} onClick={handleDelete}>
              Delete
            </Button>
          )}
          <Button variant="outline" disabled={isSubmitting} onClick={modal.dismiss}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID} disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting && <Spinner />}
            Save
          </Button>
        </>
      }
    >
      <form id={FORM_ID} noValidate onSubmit={form.handleSubmit(handleSave)}>
        <FieldGroup>
          <Controller
            name="customer"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Shipper
                </FieldLabel>
                <Input {...field} id={field.name} aria-invalid={fieldState.invalid} aria-required />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="quantity"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Quantity
                </FieldLabel>
                <NumberInput
                  {...field}
                  id={field.name}
                  suffix="units"
                  min={0}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="memo"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Notes</FieldLabel>
                <Textarea {...field} id={field.name} />
              </Field>
            )}
          />
          <Field orientation="horizontal">
            <Checkbox
              id="lab-modal-fail"
              checked={shouldFail}
              onCheckedChange={(checked) => setShouldFail(checked)}
            />
            <FieldLabel htmlFor="lab-modal-fail">Simulate save failure</FieldLabel>
          </Field>
        </FieldGroup>
      </form>
    </ModalLayout>
  );
};
