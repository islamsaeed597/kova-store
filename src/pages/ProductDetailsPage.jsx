import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Heart,
  Ruler,
  Star,
  Check,
  Plus,
  Minus,
  ChevronRight,
  Truck,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { addToCart, openCart } from "../store/slices/cartSlice";
import { toggleWishlist } from "../store/slices/wishlistSlice";
import { addReview } from "../store/slices/productsSlice";
import { COLOR_SWATCHES } from "../data/seedData";
import ProductCard from "../components/product/ProductCard";
import SizeGuideModal from "../components/product/SizeGuideModal";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.items);
  const reviewsByProduct = useSelector(
    (state) => state.products.reviewsByProduct
  );
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const product = products.find((p) => p.id === id);
  const reviews = reviewsByProduct[id] || [];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Review Form State
  const [reviewAuthor, setReviewAuthor] = useState(currentUser?.name || "");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedSize(product.sizes[0] || "M");
      setSelectedColor(product.colors[0] || "Black");
      setQuantity(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
        <h1 className="font-display text-4xl">Piece Not Found</h1>
        <p className="text-sm text-[var(--muted)]">
          This garment may have been archived or removed from the catalog.
        </p>
        <Link
          to="/catalog"
          className="inline-block px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em]"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const activePrice = product.discountPrice ?? product.price;
  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.gender === product.gender)
    .slice(0, 4);

  const handleAddToBag = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select size and color.");
      return;
    }
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        price: activePrice,
        originalPrice: product.price,
        size: selectedSize,
        color: selectedColor,
        quantity,
        image: product.images[0]?.url,
      })
    );
    toast.success(`Added ${product.name} to your bag.`);
    dispatch(openCart());
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewComment.trim()) {
      toast.error("Please complete all review fields.");
      return;
    }
    dispatch(
      addReview({
        productId: product.id,
        review: {
          author: reviewAuthor.trim(),
          rating: reviewRating,
          title: reviewTitle.trim(),
          comment: reviewComment.trim(),
        },
      })
    );
    setReviewTitle("");
    setReviewComment("");
    setReviewRating(5);
    toast.success("Thank you. Your review has been published.");
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] pb-6 border-b border-[var(--border)]">
        <Link to="/catalog" className="hover:text-[var(--ink)]">
          Catalog
        </Link>
        <ChevronRight className="w-3 h-3" strokeWidth={1.5} />
        <Link
          to={`/catalog?gender=${product.gender}`}
          className="hover:text-[var(--ink)]"
        >
          {product.gender}
        </Link>
        <ChevronRight className="w-3 h-3" strokeWidth={1.5} />
        <span className="text-[var(--ink)] font-mono-num">{product.sku}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-8">
        {/* Left: Editorial Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-[4/5] bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
            <img
              src={product.images[activeImage]?.url || product.images[0]?.url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[3/4] border overflow-hidden cursor-pointer ${
                    activeImage === idx
                      ? "border-[var(--ink)]"
                      : "border-[var(--border)] opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt || product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Specification & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 pb-6 border-b border-[var(--border)]">
            <div className="flex items-center justify-between text-[11px] font-mono-num uppercase tracking-[0.16em] text-[var(--muted)]">
              <span>{product.brand}</span>
              <span>{product.collection}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl leading-[1.05]">
              {product.name}
            </h1>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-baseline gap-3 font-mono-num">
                <span
                  className={`text-xl ${
                    hasDiscount ? "text-[var(--accent)] font-bold" : "font-bold"
                  }`}
                >
                  ${activePrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-sm text-[var(--muted)] line-through">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="px-2 py-0.5 bg-[var(--accent)] text-[var(--accent-ink)] text-[10px]">
                      -{discountPercent}%
                    </span>
                  </>
                )}
              </div>

              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 text-xs font-mono-num text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <Star className="w-3.5 h-3.5 fill-current text-[var(--ink)]" strokeWidth={1.5} />
                <span>{product.rating.toFixed(1)}</span>
                <span>({product.numReviews})</span>
              </a>
            </div>
          </div>

          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {product.description}
          </p>

          {/* Color Selector */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-2.5">
              Color — <span className="text-[var(--ink)]">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  title={color}
                  className={`w-8 h-8 flex items-center justify-center border cursor-pointer ${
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
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                Size — <span className="text-[var(--ink)]">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] underline underline-offset-4 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`py-2.5 font-mono-num text-xs border transition-colors cursor-pointer ${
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

          {/* Quantity + Add to Bag */}
          <div className="flex items-stretch gap-3 pt-2">
            <div className="inline-flex items-center border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-12 flex items-center justify-center hover:bg-[var(--surface)] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
              <span className="w-10 text-center font-mono-num text-xs">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.countInStock, q + 1))
                }
                aria-label="Increase quantity"
                className="w-10 h-12 flex items-center justify-center hover:bg-[var(--surface)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 h-12 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              Add to Bag — ${(activePrice * quantity).toFixed(2)}
            </button>

            <button
              type="button"
              onClick={() => {
                dispatch(toggleWishlist(product.id));
                toast(
                  isWishlisted
                    ? "Removed from saved items."
                    : "Saved to your wishlist."
                );
              }}
              aria-label="Toggle wishlist"
              className={`w-12 h-12 flex items-center justify-center border transition-colors cursor-pointer ${
                isWishlisted
                  ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                  : "border-[var(--border)] hover:border-[var(--ink)]"
              }`}
            >
              <Heart
                className="w-4 h-4"
                strokeWidth={1.5}
                fill={isWishlisted ? "currentColor" : "none"}
              />
            </button>
          </div>

          {/* Specification Table */}
          <div className="border-t border-[var(--border)] pt-6 space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-[var(--border)]">
              <span className="uppercase tracking-wider text-[var(--muted)]">
                Composition
              </span>
              <span className="text-right font-medium">{product.material}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--border)]">
              <span className="uppercase tracking-wider text-[var(--muted)]">
                Care
              </span>
              <span className="text-right text-[var(--muted)] max-w-[240px]">
                {product.care}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--border)]">
              <span className="uppercase tracking-wider text-[var(--muted)]">
                Availability
              </span>
              <span className="font-mono-num">
                {product.countInStock > 0
                  ? `${product.countInStock} IN STOCK`
                  : "SOLD OUT"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] text-[var(--muted)]">
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Free shipping over $180</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>30-day complimentary returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews & Ratings Section */}
      <section
        id="reviews"
        className="mt-20 pt-14 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-12"
      >
        {/* Left: Write a Review Form */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Client Feedback
            </div>
            <h2 className="font-display text-3xl sm:text-4xl mt-1">
              Reviews ({reviews.length})
            </h2>
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
          >
            <div className="text-xs uppercase tracking-[0.16em] font-medium">
              Submit a Review
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="p-1 cursor-pointer"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= reviewRating
                          ? "fill-current text-[var(--ink)]"
                          : "text-[var(--border)]"
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                ))}
                <span className="font-mono-num text-xs text-[var(--muted)] ml-2">
                  {reviewRating}.0 / 5.0
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                Headline
              </label>
              <input
                type="text"
                required
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Fit, fabric weight, drape..."
                className="w-full px-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                Review
              </label>
              <textarea
                rows={3}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your thoughts on construction and sizing..."
                className="w-full px-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              Publish Review
            </button>
          </form>
        </div>

        {/* Right: Review List */}
        <div className="lg:col-span-7 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {reviews.length === 0 ? (
            <div className="py-12 text-sm text-[var(--muted)]">
              No client reviews for this piece yet. Be the first to share your
              impressions.
            </div>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="py-6 space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }, (_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < rev.rating
                            ? "fill-current text-[var(--ink)]"
                            : "text-[var(--border)]"
                        }`}
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <span className="font-mono-num text-[11px] text-[var(--muted)]">
                    {rev.date}
                  </span>
                </div>
                <h3 className="text-sm font-medium">{rev.title}</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {rev.comment}
                </p>
                <div className="text-[11px] uppercase tracking-wider text-[var(--muted)] pt-1">
                  {rev.author} {rev.verified && "· Verified Client"}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Related Pieces */}
      <section className="mt-20 pt-14 border-t border-[var(--border)]">
        <div className="flex items-end justify-between pb-6">
          <div>
            <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Curated Pairings
            </div>
            <h2 className="font-display text-3xl mt-1">You May Also Consider</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border)]">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
};

export default ProductDetailsPage;
