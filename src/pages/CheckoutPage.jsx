import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Lock, Tag, CreditCard, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { calculateCartTotals } from "../components/cart/CartDrawer";
import {
  applyPromo,
  removePromo,
  clearCart,
} from "../store/slices/cartSlice";
import { createOrder } from "../store/slices/ordersSlice";
import { PROMO_CODES } from "../data/seedData";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items, appliedPromo } = useSelector((state) => state.cart);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const [fullName, setFullName] = useState(currentUser?.name || "Alex Rivera");
  const [email, setEmail] = useState(currentUser?.email || "alex@kova26.example");
  const [address, setAddress] = useState("418 Mercer St, Apt 6B");
  const [city, setCity] = useState("New York");
  const [postalCode, setPostalCode] = useState("10013");
  const [country, setCountry] = useState("United States");
  const [paymentMethod, setPaymentMethod] = useState("Card ending in 4242");
  const [promoInput, setPromoInput] = useState("");

  const { subtotal, discount, shippingCost, tax, total } = calculateCartTotals(
    items,
    appliedPromo
  );

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-5">
        <h1 className="font-display text-4xl">Your Bag Is Empty</h1>
        <p className="text-xs text-[var(--muted)]">
          Add garments to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/catalog"
          className="inline-block px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em]"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === code);
    if (!found) {
      toast.error("Invalid promo code. Try KOVA15, ARCHIVE20, or WELCOME25.");
      return;
    }
    if (subtotal < found.minSubtotal) {
      toast.error(`Minimum subtotal of $${found.minSubtotal} required.`);
      return;
    }
    dispatch(applyPromo(found));
    setPromoInput("");
    toast.success(`Code ${found.code} applied.`);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderId = `KV-26${Math.floor(1100 + Math.random() * 8800)}`;
    dispatch(
      createOrder({
        id: orderId,
        userId: currentUser?.id || "guest",
        customerName: fullName,
        customerEmail: email,
        paymentMethod,
        subtotal,
        discount,
        promoCode: appliedPromo?.code || null,
        shippingCost,
        tax,
        totalPrice: total,
        shippingAddress: {
          fullName,
          address,
          city,
          postalCode,
          country,
        },
        items,
      })
    );
    dispatch(clearCart());
    toast.success(`Order ${orderId} confirmed.`);
    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      <div className="pb-6 border-b border-[var(--border)] flex items-center justify-between">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Secure Checkout
          </div>
          <h1 className="font-display text-4xl mt-1">Order Dispatch</h1>
        </div>
        <Link
          to="/catalog"
          className="text-xs uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Continue Shopping</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10">
        {/* Left Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-10">
          {/* Contact & Shipping */}
          <div className="space-y-4">
            <h2 className="text-xs uppercase tracking-[0.18em] font-medium pb-2 border-b border-[var(--border)]">
              01 / Shipping Destination
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Street Address
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                  Postal Code
                </label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono-num bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <h2 className="text-xs uppercase tracking-[0.18em] font-medium pb-2 border-b border-[var(--border)]">
              02 / Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                "Card ending in 4242",
                "Apple Pay Express",
                "Cash on Delivery",
              ].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`p-4 border text-left transition-colors cursor-pointer ${
                    paymentMethod === method
                      ? "border-[var(--ink)] bg-[var(--surface)]"
                      : "border-[var(--border)] hover:border-[var(--ink)]"
                  }`}
                >
                  <CreditCard className="w-4 h-4 mb-2" strokeWidth={1.5} />
                  <div className="text-xs font-medium">{method}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Complete Order — ${total.toFixed(2)}</span>
          </button>
        </form>

        {/* Right Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
            <h2 className="text-xs uppercase tracking-[0.18em] font-medium pb-3 border-b border-[var(--border)]">
              Order Summary ({items.reduce((a, i) => a + i.quantity, 0)})
            </h2>

            <div className="divide-y divide-[var(--border)] max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="py-3.5 flex items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-18 object-cover bg-[var(--surface-alt)] border border-[var(--border)] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[var(--muted)] mt-0.5">
                      {item.color} / {item.size} × {item.quantity}
                    </div>
                  </div>
                  <div className="font-mono-num text-xs font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="pt-2 border-t border-[var(--border)]">
              {appliedPromo ? (
                <div className="flex items-center justify-between px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono-num">
                    <Tag className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.5} />
                    {appliedPromo.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(removePromo())}
                    className="text-[11px] uppercase tracking-wider text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (KOVA15)"
                    className="flex-1 px-3 py-2 text-xs font-mono-num uppercase bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-[var(--border)] bg-[var(--bg)] text-[11px] uppercase tracking-[0.14em] hover:border-[var(--ink)] cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2 text-xs pt-3 border-t border-[var(--border)]">
              <div className="flex justify-between text-[var(--muted)]">
                <span>Subtotal</span>
                <span className="font-mono-num text-[var(--ink)]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[var(--accent)]">
                  <span>Discount ({appliedPromo?.code})</span>
                  <span className="font-mono-num">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <span>Express Shipping</span>
                <span className="font-mono-num text-[var(--ink)]">
                  {shippingCost === 0 ? "COMPLIMENTARY" : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[var(--muted)]">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono-num text-[var(--ink)]">
                  ${tax.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[var(--border)] text-base font-medium">
                <span>Total</span>
                <span className="font-mono-num">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
