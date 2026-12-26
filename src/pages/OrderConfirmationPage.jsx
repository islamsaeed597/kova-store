import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { CheckCircle2, ArrowRight, Package } from "lucide-react";

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const orders = useSelector((state) => state.orders.items);
  const order = orders.find((o) => o.id === id) || orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-4">
        <h1 className="font-display text-4xl">Order Not Found</h1>
        <Link
          to="/catalog"
          className="inline-block px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em]"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
      <div className="border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10 space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono-num uppercase tracking-[0.16em] text-[var(--success)]">
          <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
          <span>Order Confirmed</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl">
          Thank you, {order.customerName.split(" ")[0]}.
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          Your order <span className="font-mono-num text-[var(--ink)]">{order.id}</span>{" "}
          has been received and is now being prepared at our atelier. A dispatch
          summary has been saved to your account.
        </p>
      </div>

      {/* Receipt Details */}
      <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div>
            <div className="uppercase tracking-wider text-[var(--muted)] mb-1">
              Order Number
            </div>
            <div className="font-mono-num font-bold">{order.id}</div>
          </div>
          <div>
            <div className="uppercase tracking-wider text-[var(--muted)] mb-1">
              Payment
            </div>
            <div>{order.paymentMethod}</div>
          </div>
          <div>
            <div className="uppercase tracking-wider text-[var(--muted)] mb-1">
              Shipping To
            </div>
            <div>
              {order.shippingAddress.address}, {order.shippingAddress.city}
            </div>
          </div>
        </div>

        <div className="p-6 divide-y divide-[var(--border)]">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-16 object-cover bg-[var(--surface)] border border-[var(--border)]"
                />
                <div>
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="text-xs text-[var(--muted)]">
                    {item.color} / {item.size} × {item.quantity}
                  </div>
                </div>
              </div>
              <div className="font-mono-num text-xs font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-[var(--surface)] flex items-center justify-between text-sm font-medium">
          <span>Total Charged</span>
          <span className="font-mono-num text-base">
            ${order.totalPrice.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          to={`/order/${order.id}`}
          className="px-6 py-3.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 hover:opacity-90"
        >
          <Package className="w-4 h-4" strokeWidth={1.5} />
          <span>Track Order Status</span>
        </Link>
        <Link
          to="/catalog"
          className="px-6 py-3.5 border border-[var(--border)] text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 hover:border-[var(--ink)]"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
