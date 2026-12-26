import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Eye, Plus } from "lucide-react";
import { toast } from "sonner";
import { toggleWishlist } from "../../store/slices/wishlistSlice";
import { addToCart, openCart } from "../../store/slices/cartSlice";
import { COLOR_SWATCHES } from "../../data/seedData";

const ProductCard = ({ product, onQuickView }) => {
  const dispatch = useDispatch();
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const isWishlisted = wishlistIds.includes(product.id);
  const [hovered, setHovered] = useState(false);

  const primaryImage = product.images[0]?.url;
  const secondaryImage = product.images[1]?.url || primaryImage;
  const activePrice = product.discountPrice ?? product.price;
  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    toast(
      isWishlisted
        ? `Removed "${product.name}" from saved items.`
        : `Saved "${product.name}" to your wishlist.`
    );
  };

  const handleQuickAdd = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        price: activePrice,
        originalPrice: product.price,
        size,
        color: product.colors[0] || "Black",
        quantity: 1,
        image: primaryImage,
      })
    );
    toast.success(`Added ${product.name} (${size}) to bag.`);
    dispatch(openCart());
  };

  return (
    <article
      className="group bg-[var(--bg)] border-r border-b border-[var(--border)] flex flex-col justify-between transition-colors"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Frame */}
      <div className="relative aspect-[3/4] bg-[var(--surface)] overflow-hidden border-b border-[var(--border)]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={hovered ? secondaryImage : primaryImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {hasDiscount && (
            <span className="px-2 py-0.5 bg-[var(--accent)] text-[var(--accent-ink)] font-mono-num text-[10px] uppercase tracking-[0.14em]">
              SALE
            </span>
          )}
          {!hasDiscount && product.isNewArrival && (
            <span className="px-2 py-0.5 bg-[var(--bg)] text-[var(--ink)] border border-[var(--border)] font-mono-num text-[10px] uppercase tracking-[0.14em]">
              NEW
            </span>
          )}
        </div>

        {/* Top Right Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
            className={`w-8 h-8 flex items-center justify-center border transition-colors cursor-pointer ${
              isWishlisted
                ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                : "bg-[var(--bg)]/90 text-[var(--ink)] border-[var(--border)] hover:border-[var(--ink)]"
            }`}
          >
            <Heart
              className="w-3.5 h-3.5"
              strokeWidth={1.5}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(product);
              }}
              aria-label="Quick view"
              className="w-8 h-8 flex items-center justify-center bg-[var(--bg)]/90 text-[var(--ink)] border border-[var(--border)] hover:border-[var(--ink)] transition-opacity sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {/* Quick Add Size Strip on Hover */}
        <div className="absolute inset-x-0 bottom-0 bg-[var(--bg)]/95 border-t border-[var(--border)] px-3 py-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-200 hidden sm:block">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] flex items-center gap-1">
              <Plus className="w-3 h-3" strokeWidth={1.5} /> Quick Add
            </span>
            <span className="font-mono-num text-[10px] text-[var(--muted)]">
              {product.colors[0]}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 5).map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => handleQuickAdd(e, size)}
                className="flex-1 min-w-[32px] py-1 text-[11px] font-mono-num border border-[var(--border)] hover:bg-[var(--ink)] hover:text-[var(--bg)] hover:border-[var(--ink)] transition-colors cursor-pointer"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Card Metadata */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
            {product.category} · {product.gender}
          </span>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                title={color}
                className="w-2.5 h-2.5 rounded-full border border-[var(--border)]"
                style={{ backgroundColor: COLOR_SWATCHES[color] || "#555" }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="text-sm font-medium leading-snug text-[var(--ink)] hover:underline underline-offset-4 line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-baseline justify-between pt-0.5">
          <div className="flex items-baseline gap-2 font-mono-num text-xs">
            <span
              className={
                hasDiscount
                  ? "text-[var(--accent)] font-bold"
                  : "text-[var(--ink)] font-medium"
              }
            >
              ${activePrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-[var(--muted)] line-through text-[11px]">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          <span className="font-mono-num text-[10px] text-[var(--muted)]">
            {product.sku}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
