import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
  Shield,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { openCart } from "../../store/slices/cartSlice";
import CartDrawer from "../cart/CartDrawer";

const NAV_LINKS = [
  { label: "Men", to: "/catalog?gender=Men" },
  { label: "Women", to: "/catalog?gender=Women" },
  { label: "Catalog", to: "/catalog" },
  { label: "Lookbook", to: "/lookbook" },
];

const StoreLayout = () => {
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const currentUser = useSelector((state) => state.auth.currentUser);
  const products = useSelector((state) => state.products.items);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const quickResults = searchTerm.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.material.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/catalog?search=${encodeURIComponent(searchTerm.trim())}`);
    setSearchOpen(false);
    setSearchTerm("");
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* Announcement Topbar */}
      <div className="border-b border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase">
          <span>Complimentary Express Shipping Over $180</span>
          <div className="hidden md:flex items-center gap-6 font-mono-num">
            <span>CODE: KOVA15 (-15%)</span>
            <span>AUTUMN / WINTER 26</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 text-[var(--ink)] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <Link
              to="/"
              className="font-display text-2xl sm:text-[26px] tracking-[0.18em] uppercase leading-none text-[var(--ink)]"
            >
              KOVA <span className="text-[var(--muted)]">/</span> 26
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className="text-xs uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors py-1"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border)] text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
            >
              <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Admin</span>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search catalog"
              className="p-2 text-[var(--ink)] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 text-[var(--ink)] hover:opacity-65 transition-opacity cursor-pointer"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-[18px] h-[18px]" strokeWidth={1.5} />
              ) : (
                <Moon className="w-[18px] h-[18px]" strokeWidth={1.5} />
              )}
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-[var(--ink)] hover:opacity-65 transition-opacity"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[15px] h-[15px] px-1 flex items-center justify-center bg-[var(--ink)] text-[var(--bg)] font-mono-num text-[9px] leading-none">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              to={currentUser ? "/profile" : "/login"}
              aria-label="Account"
              className="p-2 text-[var(--ink)] hover:opacity-65 transition-opacity"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() => dispatch(openCart())}
              aria-label="Open shopping bag"
              className="relative inline-flex items-center gap-2 pl-2 pr-1 py-1.5 text-[var(--ink)] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="font-mono-num text-xs">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar Overlay */}
        {searchOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--bg)]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 border-b border-[var(--ink)] pb-2.5"
              >
                <Search className="w-4 h-4 text-[var(--muted)]" strokeWidth={1.5} />
                <input
                  type="text"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search coats, poplin, cashmere, selvedge..."
                  className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-xs uppercase tracking-[0.14em] text-[var(--ink)] hover:opacity-70 cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchTerm("");
                  }}
                  aria-label="Close search"
                  className="p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </form>

              {quickResults.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
                  {quickResults.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchTerm("");
                      }}
                      className="flex items-center gap-3 p-2 border border-[var(--border)] hover:border-[var(--ink)] transition-colors"
                    >
                      <img
                        src={p.images[0]?.url}
                        alt={p.name}
                        className="w-12 h-16 object-cover bg-[var(--surface-alt)] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                          {p.category}
                        </div>
                        <div className="text-xs font-medium truncate mt-0.5">
                          {p.name}
                        </div>
                        <div className="font-mono-num text-xs mt-1">
                          ${(p.discountPrice ?? p.price).toFixed(2)}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[var(--bg)] border-r border-[var(--border)] h-full flex flex-col justify-between p-6 z-10">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[var(--border)]">
                <span className="font-display text-xl tracking-[0.18em] uppercase">
                  KOVA / 26
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex flex-col mt-6 divide-y divide-[var(--border)]">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-4 text-sm uppercase tracking-[0.16em] flex items-center justify-between text-[var(--ink)]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[var(--muted)]" strokeWidth={1.5} />
                  </Link>
                ))}
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-sm uppercase tracking-[0.16em] flex items-center justify-between text-[var(--ink)]"
                >
                  <span>Saved ({wishlistIds.length})</span>
                  <ArrowRight className="w-4 h-4 text-[var(--muted)]" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-sm uppercase tracking-[0.16em] flex items-center justify-between text-[var(--muted)]"
                >
                  <span>Admin Studio</span>
                  <Shield className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </nav>
            </div>
            <div className="pt-4 border-t border-[var(--border)] text-xs text-[var(--muted)]">
              {currentUser ? (
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-[var(--ink)] font-medium"
                >
                  Signed in as {currentUser.name}
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-[var(--ink)] uppercase tracking-widest"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Architectural Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)] mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-3xl tracking-[0.16em] uppercase">
              KOVA <span className="text-[var(--muted)]">/</span> 26
            </div>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">
              Contemporary monochrome tailoring and studio essentials. Designed
              for permanence, crafted in limited seasonal editions.
            </p>
            <div className="pt-2">
              <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-2">
                Private Archive Dispatch
              </div>
              {newsletterSubscribed ? (
                <div className="text-xs font-mono-num text-[var(--ink)] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 inline-block">
                  SUBSCRIBED — USE CODE KOVA15 FOR 15% OFF
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletter}
                  className="flex max-w-sm border border-[var(--border)] bg-[var(--bg)]"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 px-3.5 py-2.5 text-xs bg-transparent text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-[11px] uppercase tracking-[0.14em] font-medium hover:opacity-85 transition-opacity cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Shop
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/catalog?gender=Men" className="hover:opacity-65">
                  Menswear
                </Link>
              </li>
              <li>
                <Link to="/catalog?gender=Women" className="hover:opacity-65">
                  Womenswear
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=Outerwear" className="hover:opacity-65">
                  Outerwear
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=Knitwear" className="hover:opacity-65">
                  Knitwear
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className="hover:opacity-65">
                  AW26 Lookbook
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Client Care
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/profile" className="hover:opacity-65">
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="hover:opacity-65">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:opacity-65">
                  Saved Pieces
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:opacity-65">
                  Admin Studio
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Flagship Studios
            </div>
            <div className="text-sm text-[var(--muted)] space-y-2 leading-relaxed">
              <p>
                <span className="text-[var(--ink)] font-medium">New York</span> —
                114 Mercer St, SoHo
              </p>
              <p>
                <span className="text-[var(--ink)] font-medium">Paris</span> —
                18 Rue du Temple, Le Marais
              </p>
              <p className="font-mono-num text-xs pt-1">
                help@kova26.example
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted)]">
            <span className="font-mono-num">© 2026 KOVA / 26 ATELIER</span>
            <div className="flex items-center gap-6">
              <span>All operations persisted locally</span>
              <span className="font-mono-num">MONOLITH EDITION</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Slide-Over Cart Drawer */}
      <CartDrawer />
    </div>
  );
};

export default StoreLayout;
