import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { X, Plus, Minus, Trash2, Tag, Truck, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import {
  closeCart,
  updateCartQuantity,
  removeFromCart,
  applyPromo,
  removePromo,
} from "../../store/slices/cartSlice";
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
} from "../../data/seedData";

export const calculateCartTotals = (items, appliedPromo) => {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  let discount = 0;
  if (appliedPromo && subtotal >= appliedPromo.minSubtotal) {
    if (appliedPromo.type === "percent") {
      discount = Number(((subtotal * appliedPromo.value) / 100).toFixed(2));
    } else {
      discount = Math.min(appliedPromo.value, subtotal);
    }
  }
  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingCost =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 18;
  const tax = Number((afterDiscount * 0.08).toFixed(2));
  const total = Number((afterDiscount + shippingCost + tax).toFixed(2));
  return { subtotal, discount, shippingCost, tax, total };
};

const CartDrawer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, isDrawerOpen, appliedPromo } = useSelector(
    (state) => state.cart
  );
  const [promoInput, setPromoInput] = useState("");

  if (!isDrawerOpen) return null;

  const { subtotal, discount, shippingCost } = calculateCartTotals(
    items,
    appliedPromo
  );

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - (subtotal - discount)
  );
  const shippingProgress = Math.min(
    100,
    ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === code);
    if (!found) {
      toast.error("Invalid promo code. Try KOVA15 or ARCHIVE20.");
      return;
    }
    if (subtotal < found.minSubtotal) {
      toast.error(
        `Code ${found.code} requires a minimum subtotal of $${found.minSubtotal}.`
      );
      return;
    }
    dispatch(applyPromo(found));
    setPromoInput("");
    toast.success(`Promo code ${found.code} applied.`);
  };

  const handleCheckout = () => {
    dispatch(closeCart());
    navigate("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={() => dispatch(closeCart())}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[var(--bg)] border-l border-[var(--border)] h-full flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 className="text-xs uppercase tracking-[0.18em] font-medium">
              Shopping Bag
            </h2>
            <p className="font-mono-num text-[11px] text-[var(--muted)] mt-0.5">
              {items.reduce((acc, i) => acc + i.quantity, 0)} ITEM(S)
            </p>
          </div>
          <button
            type="button"
            onClick={() => dispatch(closeCart())}
            aria-label="Close bag"
            className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Dynamic Free Shipping Progress Bar */}
        <div className="px-6 py-3 border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-center gap-2 text-xs">
            <Truck className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
            {remainingForFreeShipping === 0 && items.length > 0 ? (
              <span className="text-[var(--ink)]">
                Complimentary express shipping unlocked.
              </span>
            ) : (
              <span className="text-[var(--muted)]">
                Add{" "}
                <strong className="font-mono-num text-[var(--ink)]">
                  ${remainingForFreeShipping.toFixed(2)}
                </strong>{" "}
                for complimentary express shipping.
              </span>
            )}
          </div>
          <div className="w-full h-[2px] bg-[var(--border)] mt-2 overflow-hidden">
            <div
              className="h-full bg-[var(--ink)] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border)] px-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
              <p className="font-display text-2xl">Your bag is empty.</p>
              <p className="text-xs text-[var(--muted)] max-w-xs">
                Explore the AW26 Monolith collection to add tailored outerwear,
                knitwear, or studio essentials.
              </p>
              <Link
                to="/catalog"
                onClick={() => dispatch(closeCart())}
                className="px-6 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em]"
              >
                Explore Catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="py-5 flex gap-4"
              >
                <Link
                  to={`/product/${item.productId}`}
                  onClick={() => dispatch(closeCart())}
                  className="w-20 h-26 bg-[var(--surface-alt)] border border-[var(--border)] shrink-0 overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={() => dispatch(closeCart())}
                        className="text-sm font-medium leading-snug hover:underline underline-offset-4 line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            removeFromCart({
                              productId: item.productId,
                              size: item.size,
                              color: item.color,
                            })
                          )
                        }
                        aria-label="Remove item"
                        className="text-[var(--muted)] hover:text-[var(--accent)] p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-[var(--muted)] mt-1">
                      {item.color} / Size {item.size}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[var(--border)]">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateCartQuantity({
                              productId: item.productId,
                              size: item.size,
                              color: item.color,
                              quantity: item.quantity - 1,
                            })
                          )
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[var(--surface)] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" strokeWidth={1.5} />
                      </button>
                      <span className="w-8 text-center font-mono-num text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateCartQuantity({
                              productId: item.productId,
                              size: item.size,
                              color: item.color,
                              quantity: item.quantity + 1,
                            })
                          )
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[var(--surface)] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="font-mono-num text-xs font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Promo */}
        {items.length > 0 && (
          <div className="border-t border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
            {/* Promo code input */}
            {appliedPromo ? (
              <div className="flex items-center justify-between px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs">
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.5} />
                  <span className="font-mono-num font-medium">
                    {appliedPromo.code}
                  </span>
                  <span className="text-[var(--muted)]">
                    (-${discount.toFixed(2)})
                  </span>
                </div>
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
                  className="flex-1 px-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--ink)] uppercase font-mono-num"
                />
                <button
                  type="submit"
                  className="px-4 py-2 border border-[var(--border)] bg-[var(--bg)] text-[11px] uppercase tracking-[0.14em] hover:border-[var(--ink)] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[var(--muted)]">
                <span>Subtotal</span>
                <span className="font-mono-num text-[var(--ink)]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[var(--accent)]">
                  <span>Promo ({appliedPromo.code})</span>
                  <span className="font-mono-num">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <span>Shipping</span>
                <span className="font-mono-num text-[var(--ink)]">
                  {shippingCost === 0 ? "COMPLIMENTARY" : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[var(--border)] text-sm font-medium">
                <span>Estimated Total</span>
                <span className="font-mono-num">
                  ${(subtotal - discount + shippingCost).toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
