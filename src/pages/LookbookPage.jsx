import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LOOKBOOK_CHAPTERS } from "../data/seedData";

const LookbookPage = () => {
  const products = useSelector((state) => state.products.items);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-20">
      {/* Editorial Header */}
      <header className="pb-10 border-b border-[var(--border)] max-w-3xl space-y-4">
        <div className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          KOVA / 26 · Visual Archive
        </div>
        <h1 className="font-display text-5xl sm:text-6xl leading-[1.02]">
          Autumn / Winter 26 Lookbook
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          A three-chapter study in monochrome tailoring, dense organic textiles,
          and architectural restraint. Every look below links directly to its
          featured garments.
        </p>
      </header>

      {/* Chapters */}
      <div className="space-y-24">
        {LOOKBOOK_CHAPTERS.map((chapter, idx) => {
          const featured = chapter.featuredProductIds
            .map((pid) => products.find((p) => p.id === pid))
            .filter(Boolean);
          const isReversed = idx % 2 === 1;

          return (
            <article
              key={chapter.id}
              className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border)]"
            >
              {/* Image Spread */}
              <div
                className={`lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[var(--surface)] overflow-hidden ${
                  isReversed
                    ? "lg:order-2 lg:border-l border-b lg:border-b-0 border-[var(--border)]"
                    : "lg:border-r border-b lg:border-b-0 border-[var(--border)]"
                }`}
              >
                <img
                  src={chapter.image}
                  alt={chapter.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Narrative + Shop The Look */}
              <div
                className={`lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-8 ${
                  isReversed ? "lg:order-1" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                    <span>CHAPTER {chapter.index}</span>
                    <span>{chapter.season}</span>
                  </div>
                  <h2 className="font-display text-4xl leading-tight">
                    {chapter.title}
                  </h2>
                  <p className="text-sm font-medium">{chapter.subtitle}</p>
                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {chapter.body}
                  </p>
                </div>

                {/* Shop The Look List */}
                <div className="space-y-3 pt-6 border-t border-[var(--border)]">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Shop This Chapter
                  </div>
                  <div className="divide-y divide-[var(--border)] border border-[var(--border)]">
                    {featured.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        className="flex items-center justify-between gap-3 p-3 hover:bg-[var(--surface)] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.images[0]?.url}
                            alt={item.name}
                            className="w-10 h-12 object-cover bg-[var(--surface-alt)] shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-medium truncate">
                              {item.name}
                            </div>
                            <div className="font-mono-num text-[11px] text-[var(--muted)] mt-0.5">
                              ${(item.discountPrice ?? item.price).toFixed(2)}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[var(--muted)] shrink-0"
                          strokeWidth={1.5}
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-[var(--border)] pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl">Explore the Complete Archive</h3>
          <p className="text-xs text-[var(--muted)] mt-1">
            Filter all {products.length} pieces by department, material, and size.
          </p>
        </div>
        <Link
          to="/catalog"
          className="px-7 py-3.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 hover:opacity-90"
        >
          <span>Shop All Pieces</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
};

export default LookbookPage;
