import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Store,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const ADMIN_NAV = [
  { label: "Overview", to: "/admin", end: true, icon: LayoutDashboard },
  { label: "Products", to: "/admin/products", end: false, icon: Package },
  { label: "Orders", to: "/admin/orders", end: false, icon: ShoppingCart },
  { label: "Clients", to: "/admin/users", end: false, icon: Users },
];

const AdminLayout = () => {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = (
    <div className="h-full flex flex-col justify-between bg-[var(--surface)] border-r border-[var(--border)]">
      <div>
        <div className="h-16 px-6 flex items-center justify-between border-b border-[var(--border)]">
          <Link
            to="/admin"
            className="font-display text-xl tracking-[0.18em] uppercase"
          >
            KOVA <span className="text-[var(--muted)]">/</span> ADMIN
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors border ${
                    isActive
                      ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                      : "border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--border)]"
                  }`
                }
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-[var(--border)] space-y-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-xs uppercase tracking-[0.14em] hover:border-[var(--ink)] cursor-pointer"
        >
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          {theme === "dark" ? (
            <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
          ) : (
            <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
          )}
        </button>

        <Link
          to="/"
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.14em] hover:opacity-90"
        >
          <Store className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Return to Store</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg)] text-[var(--ink)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 h-full">{SidebarContent}</aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden h-14 px-4 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 text-[var(--ink)] cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <span className="font-display text-lg tracking-[0.16em] uppercase">
            KOVA / ADMIN
          </span>
          <Link
            to="/"
            className="text-[11px] uppercase tracking-wider text-[var(--muted)]"
          >
            Store
          </Link>
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
