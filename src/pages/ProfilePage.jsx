import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LogOut, Package, Heart, Shield, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { logout, updateProfile } from "../store/slices/authSlice";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector((state) => state.auth.currentUser);
  const orders = useSelector((state) => state.orders.items);
  const wishlistIds = useSelector((state) => state.wishlist.ids);

  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");

  if (!currentUser) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-5">
        <h1 className="font-display text-4xl">Client Account</h1>
        <p className="text-xs text-[var(--muted)]">
          Sign in to access your saved details, order archive, and preferences.
        </p>
        <Link
          to="/login"
          className="inline-block px-7 py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em]"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(updateProfile({ name, email }));
    toast.success("Profile updated.");
  };

  const handleLogout = () => {
    dispatch(logout());
    toast("Signed out.");
    navigate("/");
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
      <div className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Client Profile · {currentUser.role.toUpperCase()}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">
            {currentUser.name}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            className="px-4 py-2.5 border border-[var(--border)] text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:border-[var(--ink)]"
          >
            <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Admin Studio</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2.5 border border-[var(--border)] text-xs uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] inline-flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Editable Profile */}
        <div className="lg:col-span-4 space-y-6">
          <form
            onSubmit={handleUpdate}
            className="border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
          >
            <div className="text-xs uppercase tracking-[0.16em] font-medium">
              Account Information
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] cursor-pointer hover:opacity-90"
            >
              Save Changes
            </button>
          </form>

          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/my-orders"
              className="border border-[var(--border)] p-4 hover:border-[var(--ink)] transition-colors"
            >
              <Package className="w-4 h-4 text-[var(--muted)] mb-2" strokeWidth={1.5} />
              <div className="font-mono-num text-xl font-bold">{orders.length}</div>
              <div className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Orders
              </div>
            </Link>
            <Link
              to="/wishlist"
              className="border border-[var(--border)] p-4 hover:border-[var(--ink)] transition-colors"
            >
              <Heart className="w-4 h-4 text-[var(--muted)] mb-2" strokeWidth={1.5} />
              <div className="font-mono-num text-xl font-bold">
                {wishlistIds.length}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Saved
              </div>
            </Link>
          </div>
        </div>

        {/* Right: Recent Orders */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase tracking-[0.18em] font-medium">
              Recent Orders
            </h2>
            <Link
              to="/my-orders"
              className="text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--ink)]"
            >
              View All
            </Link>
          </div>

          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {orders.slice(0, 4).map((order) => (
              <Link
                key={order.id}
                to={`/order/${order.id}`}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--surface)] transition-colors"
              >
                <div>
                  <div className="font-mono-num text-sm font-bold">
                    {order.id}
                  </div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">
                    {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                    {order.items.length} piece(s)
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono-num text-xs uppercase px-2.5 py-0.5 border border-[var(--border)]">
                    {order.status}
                  </span>
                  <span className="font-mono-num text-sm font-medium">
                    ${order.totalPrice.toFixed(2)}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" strokeWidth={1.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
