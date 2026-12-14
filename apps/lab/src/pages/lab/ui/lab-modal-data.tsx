import { Button } from "@acciiio/ui/button";
import { openModal } from "@acciiio/ui/modal";
import { toast } from "@acciiio/ui/toast";
import { useState } from "react";

import { LAB_ORDERS, type LabOrder } from "../config/lab-modal-options";
import { LabModalOrderForm, type LabOrderFormResult } from "./lab-modal-order-form";

// The next order number after the highest one in the list, so ids stay unique after deletes.
const getNextOrderId = (orders: LabOrder[]) => {
  const highest = Math.max(0, ...orders.map((order) => Number(order.id.slice(-4))));
  return `ORD-2026-${String(highest + 1).padStart(4, "0")}`;
};

export const LabModalData = () => {
  const [orders, setOrders] = useState(LAB_ORDERS);

  const handleEdit = async (order: LabOrder) => {
    // Data goes in as props; the result comes back from await once the modal closes.
    const result = await openModal<LabOrderFormResult>(() => <LabModalOrderForm order={order} />);
    if (result?.type === "saved") {
      setOrders((current) =>
        current.map((item) => (item.id === order.id ? { ...item, ...result.values } : item)),
      );
      toast.add({ title: `Order saved (${order.id})`, type: "success" });
    }
    if (result?.type === "deleted") {
      setOrders((current) => current.filter((item) => item.id !== order.id));
      toast.add({ title: `Order deleted (${order.id})`, type: "success" });
    }
  };

  const handleAdd = async () => {
    const result = await openModal<LabOrderFormResult>(() => <LabModalOrderForm />);
    if (result?.type === "saved") {
      const id = getNextOrderId(orders);
      setOrders((current) => [...current, { id, ...result.values }]);
      toast.add({ title: `Order added (${id})`, type: "success" });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <ul className="divide-y rounded-md border">
        {orders.map((order) => (
          <li key={order.id} className="flex items-center justify-between gap-4 px-4 py-2 text-sm">
            <span className="flex flex-wrap gap-x-3">
              <span className="font-medium">{order.id}</span>
              <span>{order.customer}</span>
              <span className="text-muted-foreground">Quantity {order.quantity}</span>
              {order.memo && <span className="text-muted-foreground">· {order.memo}</span>}
            </span>
            <Button size="sm" variant="outline" onClick={() => handleEdit(order)}>
              Edit
            </Button>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <Button variant="outline" onClick={handleAdd}>
          Add order
        </Button>
        <Button variant="ghost" onClick={() => setOrders(LAB_ORDERS)}>
          Reset list
        </Button>
      </div>
    </div>
  );
};
