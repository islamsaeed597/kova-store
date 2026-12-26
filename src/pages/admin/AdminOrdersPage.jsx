import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { updateOrderStatus, deleteOrder } from "../../store/slices/ordersSlice";

const STATUSES = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];

const AdminOrdersPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.items);
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered =
    statusFilter === "All"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const handleStatusChange = (id, status) => {
    dispatch(updateOrderStatus({ id, status }));
    toast.success(`Order ${id} marked as ${status}.`);
  };

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Fulfillment Control
          </div>
          <h1 className="font-display text-4xl mt-1">
            Orders ({orders.length})
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                statusFilter === st
                  ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                  : "border-[var(--border)] hover:border-[var(--ink)]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border border-[var(--border)]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <th className="py-3.5 px-4 font-medium">Order ID</th>
              <th className="py-3.5 px-4 font-medium">Client</th>
              <th className="py-3.5 px-4 font-medium">Items</th>
              <th className="py-3.5 px-4 font-medium">Total</th>
              <th className="py-3.5 px-4 font-medium">Status</th>
              <th className="py-3.5 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((order) => (
              <tr key={order.id} className="hover:bg-[var(--surface)]">
                <td className="py-3.5 px-4 font-mono-num font-bold">
                  {order.id}
                </td>
                <td className="py-3.5 px-4">
                  <div className="font-medium">{order.customerName}</div>
                  <div className="text-[11px] text-[var(--muted)]">
                    {order.customerEmail}
                  </div>
                </td>
                <td className="py-3.5 px-4 font-mono-num">
                  {order.items.reduce((a, i) => a + i.quantity, 0)}
                </td>
                <td className="py-3.5 px-4 font-mono-num font-medium">
                  ${order.totalPrice.toFixed(2)}
                </td>
                <td className="py-3.5 px-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className="px-2.5 py-1.5 text-xs font-mono-num bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)] cursor-pointer"
                  >
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <Link
                      to={`/order/${order.id}`}
                      className="p-1.5 border border-[var(--border)] hover:border-[var(--ink)]"
                      title="Inspect order timeline"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        dispatch(deleteOrder(order.id));
                        toast(`Order ${order.id} removed.`);
                      }}
                      className="p-1.5 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrdersPage;
