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
import { toast } from "@acciiio/ui/sonner";
import { Spinner } from "@acciiio/ui/spinner";
import { Textarea } from "@acciiio/ui/textarea";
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

  // Esc, outside click, ✕, or 취소 with unsaved input asks before closing.
  useModalDiscardGuard(isDirty);

  const handleSave = async (values: LabModalOrderValues) => {
    await wait(800); // Stands in for the save API call.
    if (shouldFail) {
      toast.error("저장하지 못했습니다", { description: "입력한 내용은 유지됩니다." });
      return;
    }
    modal.close({ type: "saved", values });
  };

  const handleDelete = async () => {
    // A question on top of this modal.
    const isConfirmed = await openModal<boolean>(
      () => (
        <ModalLayout
          title="주문을 삭제할까요?"
          description={`${order?.id} · 삭제하면 되돌릴 수 없습니다.`}
          showCloseButton={false}
          footer={
            <>
              <ModalButton variant="outline" data-autofocus>
                취소
              </ModalButton>
              <ModalButton variant="destructive" value onClick={() => wait(600)}>
                삭제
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
      title={order ? `${order.id} 편집` : "주문 추가"}
      description="변경 사항을 저장하지 않고 닫으면 확인 창이 뜹니다."
      // The delete button sits on the left, the rest on the right.
      classNames={{ footer: "sm:*:first:mr-auto" }}
      footer={
        <>
          {order && (
            <Button variant="destructive" disabled={isSubmitting} onClick={handleDelete}>
              삭제
            </Button>
          )}
          <Button variant="outline" disabled={isSubmitting} onClick={modal.dismiss}>
            취소
          </Button>
          <Button type="submit" form={FORM_ID} disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting && <Spinner />}
            저장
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
                  화주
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
                  수량
                </FieldLabel>
                <NumberInput
                  {...field}
                  id={field.name}
                  suffix="개"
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
                <FieldLabel htmlFor={field.name}>메모</FieldLabel>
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
            <FieldLabel htmlFor="lab-modal-fail">저장 실패 테스트</FieldLabel>
          </Field>
        </FieldGroup>
      </form>
    </ModalLayout>
  );
};
