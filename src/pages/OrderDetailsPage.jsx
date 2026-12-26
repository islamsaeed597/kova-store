import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Check,
  Package,
  Truck,
  Home,
  ArrowLeft,
  XCircle,
} from "lucide-react";

const TIMELINE_STEPS = [
  { key: "Confirmed", label: "Order Confirmed", icon: Check },
  { key: "Processing", label: "Atelier Processing", icon: Package },
  { key: "Shipped", label: "In Transit", icon: Truck },
  { key: "Delivered", label: "Delivered", icon: Home },
];

const getStepIndex = (status) => {
  switch (status) {
    case "Processing":
      return 1;
    case "Shipped":
      return 2;
    case "Delivered":
      return 3;
    default:
      return 0;
  }
};

const OrderDetailsPage = () => {
  const { id } = useParams();
  const orders = useSelector((state) => state.orders.items);
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-5">
        <h1 className="font-display text-4xl">Order Not Found</h1>
        <Link
          to="/my-orders"
          className="inline-block px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em]"
        >
          View All Orders
        </Link>
      </div>
    );
  }

  const isCancelled = order.status === "Cancelled";
  const activeStep = getStepIndex(order.status);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-10">
      <div className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Link
            to="/my-orders"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--ink)] mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Back to Orders</span>
          </Link>
          <h1 className="font-display text-4xl">Order {order.id}</h1>
          <p className="font-mono-num text-xs text-[var(--muted)] mt-1">
            PLACED ON {new Date(order.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>

        <span
          className={`px-3 py-1.5 font-mono-num text-xs uppercase tracking-wider border self-start sm:self-end ${
            isCancelled
              ? "border-[var(--accent)] text-[var(--accent)]"
              : "border-[var(--ink)] text-[var(--ink)]"
          }`}
        >
          {order.status}
        </span>
      </div>

      {/* Order Tracking Timeline */}
      <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-6">
          Dispatch Timeline
        </div>

        {isCancelled ? (
          <div className="flex items-center gap-3 text-sm text-[var(--accent)]">
            <XCircle className="w-5 h-5" strokeWidth={1.5} />
            <span>This order has been cancelled and refunded.</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const completed = idx <= activeStep;
              return (
                <div key={step.key} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 flex items-center justify-center border ${
                        completed
                          ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                          : "bg-[var(--bg)] text-[var(--muted)] border-[var(--border)]"
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div
                      className={`flex-1 h-[1px] hidden sm:block ${
                        idx < TIMELINE_STEPS.length - 1
                          ? completed
                            ? "bg-[var(--ink)]"
                            : "bg-[var(--border)]"
                          : "bg-transparent"
                      }`}
                    />
                  </div>
                  <div>
                    <div
                      className={`text-xs font-medium ${
                        completed ? "text-[var(--ink)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {step.label}
                    </div>
                    <div className="font-mono-num text-[10px] text-[var(--muted)] mt-0.5">
                      {completed ? "COMPLETED" : "PENDING"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Items + Shipping Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 border border-[var(--border)] divide-y divide-[var(--border)]">
          <div className="px-6 py-3.5 bg-[var(--surface)] text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Garments ({order.items.length})
          </div>
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="p-6 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 object-cover bg-[var(--surface)] border border-[var(--border)]"
                />
                <div>
                  <Link
                    to={`/product/${item.productId}`}
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    {item.name}
                  </Link>
                  <div className="text-xs text-[var(--muted)] mt-1">
                    {item.color} / Size {item.size} · Qty {item.quantity}
                  </div>
                  <div className="font-mono-num text-[11px] text-[var(--muted)] mt-0.5">
                    {item.sku}
                  </div>
                </div>
              </div>
              <div className="font-mono-num text-sm font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="border border-[var(--border)] p-6 space-y-3 text-xs">
            <div className="uppercase tracking-[0.16em] text-[var(--muted)] pb-2 border-b border-[var(--border)]">
              Shipping Address
            </div>
            <div className="font-medium text-sm">
              {order.shippingAddress.fullName}
            </div>
            <div className="text-[var(--muted)] leading-relaxed">
              {order.shippingAddress.address}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.postalCode}
              <br />
              {order.shippingAddress.country}
            </div>
          </div>

          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2 text-xs">
            <div className="uppercase tracking-[0.16em] text-[var(--muted)] pb-2 border-b border-[var(--border)]">
              Payment Summary
            </div>
            <div className="flex justify-between text-[var(--muted)]">
              <span>Subtotal</span>
              <span className="font-mono-num text-[var(--ink)]">
                ${order.subtotal.toFixed(2)}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[var(--accent)]">
                <span>Promo ({order.promoCode})</span>
                <span className="font-mono-num">
                  -${order.discount.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[var(--muted)]">
              <span>Shipping</span>
              <span className="font-mono-num text-[var(--ink)]">
                {order.shippingCost === 0
                  ? "FREE"
                  : `$${order.shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-[var(--muted)]">
              <span>Tax</span>
              <span className="font-mono-num text-[var(--ink)]">
                ${order.tax.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[var(--border)] text-sm font-medium">
              <span>Total</span>
              <span className="font-mono-num">
                ${order.totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
