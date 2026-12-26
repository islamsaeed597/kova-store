import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { MONTHLY_REVENUE_DATA } from "../../data/seedData";

const AdminOverviewPage = () => {
  const products = useSelector((state) => state.products.items);
  const orders = useSelector((state) => state.orders.items);
  const users = useSelector((state) => state.auth.users);

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const maxMonthlyRev = Math.max(...MONTHLY_REVENUE_DATA.map((d) => d.revenue));

  const categories = ["Outerwear", "Top Wear", "Bottom Wear", "Knitwear", "Accessories"];
  const categoryStats = categories.map((cat) => {
    const count = products.filter((p) => p.category === cat).length;
    const stock = products
      .filter((p) => p.category === cat)
      .reduce((acc, p) => acc + p.countInStock, 0);
    return { cat, count, stock };
  });

  const kpis = [
    {
      label: "Gross Revenue",
      value: `$${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      sub: "Live persisted orders",
      icon: DollarSign,
    },
    {
      label: "Total Orders",
      value: orders.length,
      sub: `${orders.filter((o) => o.status === "Processing").length} processing`,
      icon: ShoppingBag,
    },
    {
      label: "Catalog Pieces",
      value: products.length,
      sub: `${products.reduce((s, p) => s + p.countInStock, 0)} units in stock`,
      icon: Package,
    },
    {
      label: "Registered Clients",
      value: users.length,
      sub: `${users.filter((u) => u.role === "admin").length} admin(s)`,
      icon: Users,
    },
  ];

  return (
    <div className="space-y-10">
      <div className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Studio Telemetry
          </div>
          <h1 className="font-display text-4xl mt-1">Dashboard Overview</h1>
        </div>
        <Link
          to="/admin/products"
          className="px-5 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em] self-start sm:self-end hover:opacity-90"
        >
          Manage Catalog
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-t border-l border-[var(--border)]">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="p-6 border-r border-b border-[var(--border)] bg-[var(--bg)] space-y-3"
            >
              <div className="flex items-center justify-between text-[var(--muted)]">
                <span className="text-[11px] uppercase tracking-[0.14em]">
                  {kpi.label}
                </span>
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div className="font-mono-num text-2xl font-bold">
                {kpi.value}
              </div>
              <div className="text-xs text-[var(--muted)]">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Monthly Revenue Bar Chart */}
        <div className="lg:col-span-7 border border-[var(--border)] bg-[var(--surface)] p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                6-Month Performance
              </div>
              <h2 className="text-base font-medium mt-0.5">Monthly Revenue</h2>
            </div>
            <span className="font-mono-num text-xs text-[var(--muted)]">
              H2 / 2026
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-4 border-b border-[var(--border)]">
            {MONTHLY_REVENUE_DATA.map((d) => {
              const pct = Math.round((d.revenue / maxMonthlyRev) * 100);
              return (
                <div
                  key={d.month}
                  className="flex-1 h-full flex flex-col justify-end items-center gap-2 group"
                >
                  <span className="font-mono-num text-[10px] text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
                    ${(d.revenue / 1000).toFixed(1)}k
                  </span>
                  <div
                    className="w-full bg-[var(--ink)] transition-opacity group-hover:opacity-75"
                    style={{ height: `${pct}%` }}
                    title={`${d.month}: $${d.revenue.toLocaleString()} (${d.orders} orders)`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between font-mono-num text-[11px] text-[var(--muted)]">
            {MONTHLY_REVENUE_DATA.map((d) => (
              <span key={d.month} className="flex-1 text-center uppercase">
                {d.month}
              </span>
            ))}
          </div>
        </div>

        {/* Inventory by Category */}
        <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Stock Distribution
            </div>
            <h2 className="text-base font-medium mt-0.5">
              Inventory by Category
            </h2>
          </div>

          <div className="space-y-4">
            {categoryStats.map((item) => {
              const widthPct = Math.min(
                100,
                Math.round((item.count / Math.max(products.length, 1)) * 100)
              );
              return (
                <div key={item.cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span>{item.cat}</span>
                    <span className="font-mono-num text-[var(--muted)]">
                      {item.count} SKU · {item.stock} units
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[var(--border)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--ink)]"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs uppercase tracking-[0.18em] font-medium">
            Recent Orders
          </h2>
          <Link
            to="/admin/orders"
            className="text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1"
          >
            <span>All Orders</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                <th className="py-3 px-4 font-medium">Order ID</th>
                <th className="py-3 px-4 font-medium">Client</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Total</th>
                <th className="py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-[var(--surface)]">
                  <td className="py-3.5 px-4 font-mono-num font-bold">
                    {order.id}
                  </td>
                  <td className="py-3.5 px-4">{order.customerName}</td>
                  <td className="py-3.5 px-4 font-mono-num text-[var(--muted)]">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3.5 px-4 font-mono-num">
                    ${order.totalPrice.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono-num text-[10px] uppercase px-2 py-0.5 border border-[var(--border)]">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;
