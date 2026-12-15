import { act, render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import {
  ModalButton,
  ModalHost,
  ModalLayout,
  openModal,
  useModal,
  useModalDiscardGuard,
} from "../src/modal/index.js";
import {
  closeModal,
  dismissModal,
  getModals,
  removeModal,
  setModalGuard,
  setModalPending,
  subscribeModals,
} from "../src/modal/modal-store.js";

afterEach(() => {
  for (const entry of getModals()) {
    closeModal(entry.id, undefined);
    removeModal(entry.id);
  }
});
it("Accio! settles only the requested modal once and removes it after the closing animation", async () => {
  const listen = vi.fn();
  const unsubscribe = subscribeModals(listen);
  const first = openModal<number>(() => null);
  const second = openModal<boolean>(() => null, { role: "alertdialog" });
  const [parent, child] = getModals();
  expect(child.role).toBe("alertdialog");
  closeModal(child.id, false);
  closeModal(child.id, true);
  await dismissModal(child.id);
  expect(listen).toHaveBeenCalledTimes(3);
  expect(await second).toBe(false);
  expect(getModals()[0]).toBe(parent);
  expect(getModals()[1].isOpen).toBe(false);
  unsubscribe();
  removeModal(child.id);
  closeModal(parent.id, 0);
  expect(await first).toBe(0);
  expect(listen).toHaveBeenCalledTimes(3);
});
it("Accio! blocks pending dismissals and ignores a stale guard result after explicit close", async () => {
  const result = openModal<string>(() => null);
  const [{ id }] = getModals();
  const answer = Promise.withResolvers<boolean>();
  const guard = vi.fn(() => answer.promise);
  setModalGuard(id, guard);
  setModalPending(id, true);
  await dismissModal(id);
  expect(guard).not.toHaveBeenCalled();
  setModalPending(id, false);
  const dismiss = dismissModal(id);
  expect(guard).toHaveBeenCalledTimes(1);
  closeModal(id, "saved");
  answer.resolve(true);
  await dismiss;
  expect(await result).toBe("saved");
});
it.each(["header", "footer", "both", "none"] as const)(
  "Accio! focuses cancel and resolves a typed result with fixed=%s",
  async (fixed) => {
    const result = openModal<boolean>(
      () => (
        <ModalLayout
          fixed={fixed}
          title="Confirm"
          description="Continue?"
          footer={
            <>
              <ModalButton data-autofocus>Cancel</ModalButton>
              <ModalButton value>Accept</ModalButton>
            </>
          }
        >
          Content
        </ModalLayout>
      ),
      { role: "alertdialog" },
    );
    render(<ModalHost />);
    const dialog = await screen.findByRole("alertdialog", { name: "Confirm" });
    await waitFor(() => expect(document.activeElement).toBe(within(dialog).getByText("Cancel")));
    await userEvent.click(within(dialog).getByText("Accept"));
    expect(await result).toBe(true);
    await waitFor(() => expect(getModals()).toHaveLength(0));
  },
);
it("Accio! locks every action while saving, recovers from failure and permits a retry", async () => {
  const deferred = Promise.withResolvers<void>();
  const save = vi.fn().mockReturnValueOnce(deferred.promise).mockResolvedValueOnce(undefined);
  const result = openModal<string>(() => (
    <ModalLayout
      title="Edit"
      footer={
        <>
          <ModalButton>Cancel</ModalButton>
          <ModalButton value="saved" onClick={save}>
            Save
          </ModalButton>
        </>
      }
    />
  ));
  render(<ModalHost />);
  const user = userEvent.setup();
  const submit = await screen.findByRole<HTMLButtonElement>("button", { name: "Save" });
  await user.click(submit);
  expect(submit.getAttribute("aria-busy")).toBe("true");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Cancel" }).disabled).toBe(true);
  await user.click(submit);
  await user.keyboard("{Escape}");
  expect(save).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("dialog")).toBeTruthy();
  await act(async () => {
    deferred.reject(new Error("offline"));
  });
  expect(submit.disabled).toBe(false);
  await user.click(submit);
  expect(await result).toBe("saved");
});

const Form = () => {
  useModalDiscardGuard(true);
  const modal = useModal();
  return (
    <ModalLayout title="Draft">
      <button type="button" onClick={modal.dismiss}>
        Exit
      </button>
    </ModalLayout>
  );
};

it("Accio! keeps a dirty form on cancel and dismisses it only after confirmation", async () => {
  const result = openModal(() => <Form />);
  render(<ModalHost />);
  const user = userEvent.setup();
  await user.click(await screen.findByText("Exit"));
  const guard = await screen.findByRole("alertdialog");
  await user.click(within(guard).getByText("Keep editing"));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  expect(screen.getByRole("dialog", { name: "Draft" })).toBeTruthy();
  await user.click(screen.getByText("Exit"));
  await user.click(within(await screen.findByRole("alertdialog")).getByText("Close"));
  expect(await result).toBeUndefined();
});

it("Accio! asks once for simultaneous dismissals and ignores a reply after saving starts", async () => {
  const result = openModal<string>(() => null);
  const [{ id }] = getModals();
  const answer = Promise.withResolvers<boolean>();
  const guard = vi.fn(() => answer.promise);
  setModalGuard(id, guard);
  const first = dismissModal(id);
  const second = dismissModal(id);
  setModalPending(id, true);
  answer.resolve(true);
  await Promise.all([first, second]);
  expect(guard).toHaveBeenCalledTimes(1);
  expect(getModals()[0].isOpen).toBe(true);
  closeModal(id, "saved");
  expect(await result).toBe("saved");
});

it("Accio! discards an outdated dismissal and asks the new guard before closing", async () => {
  const result = openModal(() => null);
  const [{ id }] = getModals();
  const answer = Promise.withResolvers<boolean>();
  setModalGuard(id, () => answer.promise);
  const pending = dismissModal(id);
  const current = vi.fn(() => true);
  setModalGuard(id, current);
  answer.resolve(true);
  await pending;
  expect(getModals()[0].isOpen).toBe(true);
  await dismissModal(id);
  expect(current).toHaveBeenCalledOnce();
  expect(await result).toBeUndefined();
});
