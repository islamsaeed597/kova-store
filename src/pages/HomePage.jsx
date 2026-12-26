import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowRight, ArrowUpRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { EDITORIAL_ASSETS } from "../data/seedData";
import ProductCard from "../components/product/ProductCard";
import QuickViewModal from "../components/product/QuickViewModal";

const HomePage = () => {
  const products = useSelector((state) => state.products.items);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const heroFeature = products[0];

  return (
    <div>
      {/* 1. Asymmetric Architectural Hero */}
      <section className="border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-12 py-14 sm:py-20 lg:py-24 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--border)]">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-[11px] font-mono-num uppercase tracking-[0.2em] text-[var(--muted)]">
                <span>Collection 04</span>
                <span className="w-6 h-[1px] bg-[var(--border)]" />
                <span>AW / 26</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[72px] leading-[0.98] tracking-tight text-[var(--ink)]">
                Form reduced to pure silhouette.
              </h1>

              <p className="text-sm sm:text-base text-[var(--muted)] max-w-md leading-relaxed">
                Architectural outerwear, heavyweight organic cotton shirting,
                and extra-fine merino knitwear. Stripped of excess, cut for
                permanence.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/catalog"
                  className="px-7 py-3.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/lookbook"
                  className="px-7 py-3.5 border border-[var(--border)] text-xs uppercase tracking-[0.18em] font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                >
                  View Lookbook
                </Link>
              </div>
            </div>

            {/* Bottom Hero Index Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-12 mt-12 border-t border-[var(--border)]">
              <div>
                <div className="font-mono-num text-lg sm:text-xl font-bold">
                  {products.length}
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mt-0.5">
                  Archive Pieces
                </div>
              </div>
              <div>
                <div className="font-mono-num text-lg sm:text-xl font-bold">
                  100%
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mt-0.5">
                  Natural Fibers
                </div>
              </div>
              <div>
                <div className="font-mono-num text-lg sm:text-xl font-bold">
                  48H
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mt-0.5">
                  Global Dispatch
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual Column */}
          <div className="lg:col-span-6 relative bg-[var(--surface)] min-h-[420px] lg:min-h-[620px] flex flex-col justify-end overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85"
              alt="KOVA AW26 Editorial Campaign"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="relative z-10 m-4 sm:m-6 bg-[var(--bg)]/95 border border-[var(--border)] p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono-num uppercase tracking-[0.16em] text-[var(--muted)]">
                  LOOK 01 · FEATURED PIECE
                </div>
                <div className="text-sm font-medium mt-0.5">
                  {heroFeature?.name}
                </div>
              </div>
              {heroFeature && (
                <Link
                  to={`/product/${heroFeature.id}`}
                  className="shrink-0 px-4 py-2 border border-[var(--ink)] text-[11px] font-mono-num uppercase tracking-wider hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>${(heroFeature.discountPrice ?? heroFeature.price).toFixed(0)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dual Department Split (Men / Women) */}
      <section className="border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          <Link
            to="/catalog?gender=Men"
            className="group relative w-full h-[460px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-[var(--surface)] flex flex-col justify-end p-6 sm:p-10"
          >
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85"
              alt="Menswear Collection"
              className="absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="relative z-10 flex items-end justify-between text-white">
              <div>
                <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] opacity-80">
                  Department 01
                </div>
                <h2 className="font-display text-4xl sm:text-5xl mt-1">
                  Menswear
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] border-b border-white/60 pb-1">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </span>
            </div>
          </Link>

          <Link
            to="/catalog?gender=Women"
            className="group relative w-full h-[460px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-[var(--surface)] flex flex-col justify-end p-6 sm:p-10"
          >
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
              alt="Womenswear Collection"
              className="absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="relative z-10 flex items-end justify-between text-white">
              <div>
                <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] opacity-80">
                  Department 02
                </div>
                <h2 className="font-display text-4xl sm:text-5xl mt-1">
                  Womenswear
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] border-b border-white/60 pb-1">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. New Arrivals Hairline Gallery Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div>
            <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              01 / New Arrivals
            </div>
            <h2 className="font-display text-3xl sm:text-4xl mt-1">
              Latest Season Releases
            </h2>
          </div>
          <Link
            to="/catalog?sort=newest"
            className="text-xs uppercase tracking-[0.16em] inline-flex items-center gap-1.5 text-[var(--ink)] hover:opacity-65 transition-opacity"
          >
            <span>View Full Catalog ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border)]">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 4. Editorial Lookbook Feature Banner */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="border border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 bg-[var(--surface)]">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--border)]">
            <img
              src={EDITORIAL_ASSETS.featured}
              alt="KOVA Atelier Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Editorial Study · AW26
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.05]">
                Tailored for movement, built for stillness.
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Every KOVA garment begins with fabric weight and architectural
                proportion. Explore our three-chapter Autumn/Winter visual study
                photographed in raw concrete daylight.
              </p>
            </div>
            <div>
              <Link
                to="/lookbook"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium hover:opacity-90 transition-opacity"
              >
                <span>Read the Lookbook</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best Sellers Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div>
            <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              02 / Most Requested
            </div>
            <h2 className="font-display text-3xl sm:text-4xl mt-1">
              Permanent Icons
            </h2>
          </div>
          <Link
            to="/catalog?sort=rating"
            className="text-xs uppercase tracking-[0.16em] inline-flex items-center gap-1.5 text-[var(--ink)] hover:opacity-65 transition-opacity"
          >
            <span>Shop Icons</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border)]">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 6. Atelier Service Pillars */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--border)] divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          <div className="p-6 sm:p-8 flex items-start gap-4">
            <Truck className="w-5 h-5 text-[var(--ink)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h3 className="text-xs uppercase tracking-[0.16em] font-medium">
                Complimentary Express Delivery
              </h3>
              <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
                Free tracked courier shipping on all orders above $180 with
                protective garment bags.
              </p>
            </div>
          </div>
          <div className="p-6 sm:p-8 flex items-start gap-4">
            <RotateCcw className="w-5 h-5 text-[var(--ink)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h3 className="text-xs uppercase tracking-[0.16em] font-medium">
                30-Day Atelier Returns
              </h3>
              <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
                Effortless exchanges and complimentary return pickup within 30
                days of delivery.
              </p>
            </div>
          </div>
          <div className="p-6 sm:p-8 flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-[var(--ink)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h3 className="text-xs uppercase tracking-[0.16em] font-medium">
                Certified Natural Materials
              </h3>
              <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
                Traceable Italian virgin wool, Japanese selvedge denim, and
                organic cotton poplin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default HomePage;
