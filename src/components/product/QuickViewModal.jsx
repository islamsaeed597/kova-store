import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { X, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { addToCart, openCart } from "../../store/slices/cartSlice";
import { COLOR_SWATCHES } from "../../data/seedData";

const QuickViewModal = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "M");
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || "Black"
  );

  if (!product) return null;

  const activePrice = product.discountPrice ?? product.price;
  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;

  const handleAdd = () => {
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        price: activePrice,
        originalPrice: product.price,
        size: selectedSize,
        color: selectedColor,
        quantity: 1,
        image: product.images[0]?.url,
      })
    );
    toast.success(`Added ${product.name} to your bag.`);
    onClose();
    dispatch(openCart());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-[var(--bg)] border border-[var(--border)] grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Image */}
        <div className="bg-[var(--surface)] aspect-[4/5] md:aspect-auto border-b md:border-b-0 md:border-r border-[var(--border)]">
          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                {product.brand} · {product.sku}
              </div>
              <h3 className="font-display text-3xl leading-tight mt-1">
                {product.name}
              </h3>
              <div className="flex items-baseline gap-2.5 mt-2 font-mono-num text-sm">
                <span
                  className={
                    hasDiscount ? "text-[var(--accent)] font-bold" : "font-medium"
                  }
                >
                  ${activePrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="line-through text-[var(--muted)] text-xs">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[var(--muted)]">
              {product.description}
            </p>

            {/* Color Selector */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-2">
                Color — <span className="text-[var(--ink)]">{selectedColor}</span>
              </div>
              <div className="flex items-center gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    title={color}
                    className={`w-7 h-7 flex items-center justify-center border cursor-pointer ${
                      selectedColor === color
                        ? "border-[var(--ink)] ring-1 ring-[var(--ink)]"
                        : "border-[var(--border)]"
                    }`}
                    style={{ backgroundColor: COLOR_SWATCHES[color] || "#555" }}
                  >
                    {selectedColor === color && (
                      <Check
                        className={`w-3.5 h-3.5 ${
                          color === "Chalk" || color === "Sand"
                            ? "text-black"
                            : "text-white"
                        }`}
                        strokeWidth={2}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-2">
                Size
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] px-3 py-2 font-mono-num text-xs border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                        : "border-[var(--border)] hover:border-[var(--ink)]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              Add to Bag — ${activePrice.toFixed(2)}
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="w-full py-2.5 border border-[var(--border)] text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-1.5 text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
            >
              <span>Full Product Specification</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
