import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { clearWishlist } from "../store/slices/wishlistSlice";
import { addToCart, openCart } from "../store/slices/cartSlice";
import ProductCard from "../components/product/ProductCard";
import QuickViewModal from "../components/product/QuickViewModal";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const products = useSelector((state) => state.products.items);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const savedProducts = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const handleMoveAllToBag = () => {
    savedProducts.forEach((product) => {
      dispatch(
        addToCart({
          productId: product.id,
          name: product.name,
          sku: product.sku,
          price: product.discountPrice ?? product.price,
          originalPrice: product.price,
          size: product.sizes[0] || "M",
          color: product.colors[0] || "Black",
          quantity: 1,
          image: product.images[0]?.url,
        })
      );
    });
    toast.success(`Added ${savedProducts.length} saved piece(s) to your bag.`);
    dispatch(openCart());
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="pb-8 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Saved Archive
          </div>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">
            Wishlist ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleMoveAllToBag}
              className="px-5 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Move All to Bag</span>
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch(clearWishlist());
                toast("Wishlist cleared.");
              }}
              className="px-4 py-2.5 border border-[var(--border)] text-xs uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-24 text-center space-y-5">
          <h2 className="font-display text-3xl">Your saved archive is empty.</h2>
          <p className="text-xs text-[var(--muted)] max-w-sm mx-auto">
            Click the heart icon on any garment to curate your personal
            selection. Saved pieces persist across sessions.
          </p>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em]"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border)] mt-8">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default WishlistPage;
