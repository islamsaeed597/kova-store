import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowUpRight } from "lucide-react";

const MyOrdersPage = () => {
  const orders = useSelector((state) => state.orders.items);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-8">
      <div className="pb-6 border-b border-[var(--border)]">
        <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
          Order Archive
        </div>
        <h1 className="font-display text-4xl sm:text-5xl mt-1">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="border border-[var(--border)] p-16 text-center space-y-4">
          <p className="font-display text-3xl">No orders recorded yet.</p>
          <Link
            to="/catalog"
            className="inline-block px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em]"
          >
            Shop Catalog
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                <th className="py-3.5 px-5 font-medium">Order ID</th>
                <th className="py-3.5 px-5 font-medium">Date</th>
                <th className="py-3.5 px-5 font-medium">Client</th>
                <th className="py-3.5 px-5 font-medium">Items</th>
                <th className="py-3.5 px-5 font-medium">Total</th>
                <th className="py-3.5 px-5 font-medium">Status</th>
                <th className="py-3.5 px-5 font-medium text-right">Track</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-[var(--surface)] transition-colors"
                >
                  <td className="py-4 px-5 font-mono-num font-bold">
                    {order.id}
                  </td>
                  <td className="py-4 px-5 font-mono-num text-[var(--muted)]">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-5">{order.customerName}</td>
                  <td className="py-4 px-5 font-mono-num">
                    {order.items.reduce((a, i) => a + i.quantity, 0)}
                  </td>
                  <td className="py-4 px-5 font-mono-num font-medium">
                    ${order.totalPrice.toFixed(2)}
                  </td>
                  <td className="py-4 px-5">
                    <span
                      className={`inline-block px-2.5 py-0.5 font-mono-num text-[10px] uppercase tracking-wider border ${
                        order.status === "Cancelled"
                          ? "border-[var(--accent)] text-[var(--accent)]"
                          : order.status === "Delivered"
                          ? "border-[var(--success)] text-[var(--success)]"
                          : "border-[var(--border)] text-[var(--ink)]"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <Link
                      to={`/order/${order.id}`}
                      className="inline-flex items-center gap-1 uppercase tracking-wider hover:underline underline-offset-4"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
