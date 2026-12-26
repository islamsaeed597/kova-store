import React, { useMemo, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProductCard from "../components/product/ProductCard";
import QuickViewModal from "../components/product/QuickViewModal";
import { COLOR_SWATCHES } from "../data/seedData";

const CATEGORIES = ["Outerwear", "Top Wear", "Bottom Wear", "Knitwear", "Accessories"];
const GENDERS = ["All", "Men", "Women"];
const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = ["Black", "Chalk", "Charcoal", "Sand", "Slate", "Espresso", "Stone", "Olive"];
const ITEMS_PER_PAGE = 8;

const CatalogPage = () => {
  const products = useSelector((state) => state.products.items);
  const [searchParams, setSearchParams] = useSearchParams();

  const [gender, setGender] = useState(searchParams.get("gender") || "All");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [size, setSize] = useState("All");
  const [color, setColor] = useState("All");
  const [maxPrice, setMaxPrice] = useState(500);
  const [saleOnly, setSaleOnly] = useState(false);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Sync URL query params when navigating from header links
  useEffect(() => {
    setGender(searchParams.get("gender") || "All");
    setCategory(searchParams.get("category") || "All");
    setSearch(searchParams.get("search") || "");
    if (searchParams.get("sort")) setSortBy(searchParams.get("sort"));
    setCurrentPage(1);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (gender !== "All") {
      list = list.filter((p) => p.gender.toLowerCase() === gender.toLowerCase());
    }
    if (category !== "All") {
      list = list.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }
    if (size !== "All") {
      list = list.filter((p) => p.sizes.includes(size));
    }
    if (color !== "All") {
      list = list.filter((p) => p.colors.includes(color));
    }
    if (saleOnly) {
      list = list.filter((p) => p.discountPrice && p.discountPrice < p.price);
    }
    list = list.filter((p) => (p.discountPrice ?? p.price) <= maxPrice);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        list.sort(
          (a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price)
        );
        break;
      case "price-desc":
        list.sort(
          (a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price)
        );
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      default:
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return list;
  }, [products, gender, category, size, color, maxPrice, saleOnly, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    gender !== "All" ||
    category !== "All" ||
    size !== "All" ||
    color !== "All" ||
    maxPrice < 500 ||
    saleOnly ||
    search.trim() !== "";

  const clearAllFilters = () => {
    setGender("All");
    setCategory("All");
    setSize("All");
    setColor("All");
    setMaxPrice(500);
    setSaleOnly(false);
    setSearch("");
    setSortBy("featured");
    setCurrentPage(1);
    setSearchParams({});
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const FilterPanel = (
    <div className="space-y-7">
      {/* Department */}
      <div>
        <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
          Department
        </div>
        <div className="flex flex-wrap gap-1.5">
          {GENDERS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGender(g);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                gender === g
                  ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                  : "border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink)]"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="pt-5 border-t border-[var(--border)]">
        <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
          Category
        </div>
        <div className="space-y-1.5">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setCurrentPage(1);
              }}
              className={`w-full text-left py-1 text-xs flex items-center justify-between cursor-pointer ${
                category === cat
                  ? "text-[var(--ink)] font-medium underline underline-offset-4"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <span>{cat}</span>
              <span className="font-mono-num text-[10px]">
                {cat === "All"
                  ? products.length
                  : products.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="pt-5 border-t border-[var(--border)]">
        <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
          Size
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["All", ...SIZES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSize(s);
                setCurrentPage(1);
              }}
              className={`py-1.5 font-mono-num text-xs border transition-colors cursor-pointer ${
                size === s
                  ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                  : "border-[var(--border)] hover:border-[var(--ink)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div className="pt-5 border-t border-[var(--border)]">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Color
          </span>
          {color !== "All" && (
            <button
              type="button"
              onClick={() => setColor("All")}
              className="text-[10px] uppercase tracking-wider text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setColor(color === c ? "All" : c);
                setCurrentPage(1);
              }}
              title={c}
              className={`w-6 h-6 rounded-full border cursor-pointer transition-transform ${
                color === c
                  ? "ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--bg)] scale-105"
                  : "border-[var(--border)]"
              }`}
              style={{ backgroundColor: COLOR_SWATCHES[c] }}
            />
          ))}
        </div>
      </div>

      {/* Price Ceiling */}
      <div className="pt-5 border-t border-[var(--border)]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Max Price
          </span>
          <span className="font-mono-num text-xs">${maxPrice}</span>
        </div>
        <input
          type="range"
          min={60}
          max={500}
          step={10}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="w-full accent-[var(--ink)] cursor-pointer"
        />
        <div className="flex justify-between font-mono-num text-[10px] text-[var(--muted)] mt-1">
          <span>$60</span>
          <span>$500</span>
        </div>
      </div>

      {/* Sale Only Toggle */}
      <div className="pt-5 border-t border-[var(--border)]">
        <label className="flex items-center justify-between cursor-pointer text-xs">
          <span className="uppercase tracking-[0.14em] text-[var(--muted)]">
            On Sale Only
          </span>
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={(e) => {
              setSaleOnly(e.target.checked);
              setCurrentPage(1);
            }}
            className="w-4 h-4 accent-[var(--ink)] cursor-pointer"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full py-2.5 border border-[var(--ink)] text-xs uppercase tracking-[0.16em] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      {/* Page Header */}
      <div className="pb-8 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Archive / {gender === "All" ? "Full Collection" : gender}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">
            {category === "All" ? "AW26 Catalog" : category}
          </h1>
        </div>

        {/* Search + Sort Bar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:flex-initial">
            <Search
              className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Filter by keyword or SKU..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--ink)]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="px-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] focus:outline-none focus:border-[var(--ink)] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border)] text-xs uppercase tracking-wider cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 pr-2">
          {FilterPanel}
        </aside>

        {/* Product Grid Column */}
        <div className="lg:col-span-9 space-y-6">
          {/* Result Counter Bar */}
          <div className="flex items-center justify-between text-xs text-[var(--muted)]">
            <span className="font-mono-num">
              SHOWING {paginatedProducts.length} OF {filteredProducts.length}{" "}
              PIECES
            </span>
            <span className="font-mono-num">
              PAGE {safePage} / {totalPages}
            </span>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="border border-[var(--border)] p-16 text-center space-y-4">
              <p className="font-display text-3xl">No matching pieces found.</p>
              <p className="text-xs text-[var(--muted)]">
                Try broadening your price ceiling or clearing active filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-6 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Reset Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-t border-l border-[var(--border)]">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pt-6 flex items-center justify-between border-t border-[var(--border)]">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => handlePageChange(safePage - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[var(--border)] text-xs uppercase tracking-wider disabled:opacity-35 hover:border-[var(--ink)] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      className={`w-9 h-9 font-mono-num text-xs border transition-colors cursor-pointer ${
                        page === safePage
                          ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                          : "border-[var(--border)] hover:border-[var(--ink)]"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[var(--border)] text-xs uppercase tracking-wider disabled:opacity-35 hover:border-[var(--ink)] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[var(--bg)] border-r border-[var(--border)] h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--border)]">
              <span className="text-xs uppercase tracking-[0.18em] font-medium">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default CatalogPage;
