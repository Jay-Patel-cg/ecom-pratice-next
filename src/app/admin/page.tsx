import { Suspense } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  DollarSign,
  Package,
  Plus,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { getAdminStats } from "@/lib/services/stats.service";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
} from "@/lib/order-status";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function DashboardContent() {
  const stats = await getAdminStats();
  const maxDaily = Math.max(
    1,
    ...stats.dailyRevenue.map((d) => Math.max(0, d.amount))
  );

  return (
    <div className="space-y-8">
      {/* Revenue Ledger Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
            Revenue Ledger (Delivered Sales minus Refunds)
          </h2>
          <span className="text-xs font-medium text-[#8C867B]">
            COD Ledger &bull; Real-time
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div className="rounded-lg border border-[#777B5A]/40 bg-[#F8F6F2] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5A5E42]">
              <span>Today</span>
              <DollarSign strokeWidth={1.5} className="h-4 w-4" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-[#222222]">
              {formatCurrency(stats.revenue.today)}
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4">
            <p className="text-xs font-semibold text-[#6B6860]">Yesterday</p>
            <p className="mt-2 text-2xl font-semibold text-[#222222]">
              {formatCurrency(stats.revenue.yesterday)}
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#777B5A]">
              <span>This Week</span>
              <TrendingUp strokeWidth={1.5} className="h-4 w-4" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-[#222222]">
              {formatCurrency(stats.revenue.thisWeek)}
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4">
            <p className="text-xs font-semibold text-[#6B6860]">Last Week</p>
            <p className="mt-2 text-2xl font-semibold text-[#222222]">
              {formatCurrency(stats.revenue.lastWeek)}
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4">
            <p className="text-xs font-semibold text-[#6B6860]">This Month</p>
            <p className="mt-2 text-2xl font-semibold text-[#222222]">
              {formatCurrency(stats.revenue.thisMonth)}
            </p>
          </div>

          <div className="rounded-lg border border-[#222222] bg-[#222222] p-4 text-[#F8F6F2]">
            <p className="text-xs font-semibold text-[#C2BDB2]">
              All-Time Net
            </p>
            <p className="mt-2 text-2xl font-semibold text-[#A9AE8D]">
              {formatCurrency(stats.revenue.total)}
            </p>
          </div>
        </div>
      </section>

      {/* 7-Day Revenue Chart + Top Selling Products */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-[#E5E0D5] bg-white p-6">
          <div className="flex items-center justify-between pb-6">
            <div className="flex items-center gap-2">
              <BarChart3 strokeWidth={1.5} className="h-5 w-5 text-[#777B5A]" />
              <h2 className="text-base font-semibold text-[#222222]">
                Last 7 Days Revenue
              </h2>
            </div>
            <span className="text-xs text-[#8C867B]">Daily Net Sales</span>
          </div>

          <div className="flex h-48 items-end justify-between gap-3 border-b border-[#F4F1EB] pb-2">
            {stats.dailyRevenue.map((day) => {
              const heightPct =
                day.amount > 0
                  ? Math.max(8, Math.round((day.amount / maxDaily) * 100))
                  : 4;
              return (
                <div
                  key={day.date}
                  className="group flex flex-1 flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="text-[10px] font-semibold text-[#6B6860] opacity-0 transition-opacity group-hover:opacity-100">
                    {formatCurrency(day.amount)}
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    title={`${day.date}: ${formatCurrency(day.amount)}`}
                    className={`w-full max-w-[44px] rounded-t-md transition-colors ${
                      day.amount > 0
                        ? "bg-[#222222] group-hover:bg-[#777B5A]"
                        : "bg-[#EAE5DC]"
                    }`}
                  />
                  <span className="text-xs font-medium text-[#6B6860]">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6">
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-base font-semibold text-[#222222]">
              Top-Selling Garments
            </h2>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-[#777B5A] hover:underline"
            >
              Catalog
            </Link>
          </div>

          {stats.topSellingProducts.length === 0 ? (
            <p className="text-sm text-[#6B6860]">
              No sales data recorded yet. Place an order to see top garments.
            </p>
          ) : (
            <ul className="divide-y divide-[#F4F1EB] text-sm">
              {stats.topSellingProducts.map((item, index) => (
                <li
                  key={item._id}
                  className="flex items-center justify-between py-2.5 gap-2"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#222222]">
                      #{index + 1} {item.name}
                    </p>
                    <p className="text-xs text-[#6B6860]">
                      {item.unitsSold} pieces sold
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-[#5A5E42]">
                    {formatCurrency(item.revenue)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Order & Store Statistics */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
          Order &amp; Store Overview
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4">
            <div className="flex items-center justify-between text-xs text-[#6B6860]">
              <span>Total Orders</span>
              <ShoppingBag strokeWidth={1.5} className="h-4 w-4 text-[#8C867B]" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-[#222222]">
              {stats.orders.total}
            </p>
          </div>

          <Link
            href="/admin/orders?status=PENDING"
            className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 transition-colors hover:border-amber-400"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
              <span>Pending Orders</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-amber-900">
              {stats.orders.pending}
            </p>
          </Link>

          <Link
            href="/admin/orders?status=CONFIRMED"
            className="rounded-lg border border-[#E5E0D5] bg-[#F8F6F2] p-4 transition-colors hover:border-[#777B5A]"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#222222]">
              <span>Confirmed / Shipped</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-[#222222]">
              {stats.orders.inProgress}
            </p>
          </Link>

          <Link
            href="/admin/orders?status=DELIVERED"
            className="rounded-lg border border-[#777B5A]/30 bg-[#777B5A]/10 p-4 transition-colors hover:border-[#777B5A]"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#4E5238]">
              <span>Delivered</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-[#222222]">
              {stats.orders.delivered}
            </p>
          </Link>

          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4">
            <p className="text-xs text-[#6B6860]">Cancelled / Rejected</p>
            <p className="mt-1 text-2xl font-semibold text-[#222222]">
              {stats.orders.cancelledOrRejected}
            </p>
          </div>

          <Link
            href="/admin/orders?status=RETURN_REQUESTED"
            className="rounded-lg border border-orange-200 bg-orange-50/70 p-4 transition-colors hover:border-orange-400"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-orange-800">
              <span>Return Requests</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-orange-900">
              {stats.orders.returnRequests}
            </p>
          </Link>

          <Link
            href="/admin/products"
            className="rounded-lg border border-[#E5E0D5] bg-white p-4 transition-colors hover:border-[#222222]"
          >
            <div className="flex items-center justify-between text-xs text-[#6B6860]">
              <span>Active Garments</span>
              <Package strokeWidth={1.5} className="h-4 w-4 text-[#8C867B]" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-[#222222]">
              {stats.counts.totalProducts}
            </p>
          </Link>

          <Link
            href="/admin/users"
            className="rounded-lg border border-[#E5E0D5] bg-white p-4 transition-colors hover:border-[#222222]"
          >
            <div className="flex items-center justify-between text-xs text-[#6B6860]">
              <span>Total Customers</span>
              <Users strokeWidth={1.5} className="h-4 w-4 text-[#8C867B]" />
            </div>
            <p className="mt-1 text-2xl font-semibold text-[#222222]">
              {stats.counts.totalCustomers}
            </p>
          </Link>
        </div>
      </section>

      {/* Recent Orders & Low Stock */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-[#E5E0D5] bg-white p-6">
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-base font-semibold text-[#222222]">Recent Orders</h2>
            <Link
              href="/admin/orders?status=ALL"
              className="text-xs font-semibold text-[#777B5A] hover:underline"
            >
              View all
            </Link>
          </div>

          {stats.recentOrders.length === 0 ? (
            <p className="text-sm text-[#6B6860]">No orders yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E0D5] text-xs text-[#6B6860]">
                    <th className="pb-2 font-medium">Order</th>
                    <th className="pb-2 font-medium">Customer</th>
                    <th className="pb-2 font-medium">Date</th>
                    <th className="pb-2 font-medium">Total</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F1EB]">
                  {stats.recentOrders.map((order) => {
                    const customerName =
                      typeof order.user === "object"
                        ? order.user.name
                        : "Customer";
                    return (
                      <tr key={order._id} className="hover:bg-[#F8F6F2]">
                        <td className="py-2.5 font-medium">
                          <Link
                            href={`/admin/orders/${order._id}`}
                            className="text-[#222222] underline-offset-4 hover:underline"
                          >
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-2.5 text-[#6B6860]">{customerName}</td>
                        <td className="py-2.5 text-[#8C867B] text-xs">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="py-2.5 font-semibold text-[#222222]">
                          {formatCurrency(order.total)}
                        </td>
                        <td className="py-2.5">
                          <span
                            className={`rounded-sm border px-2 py-0.5 text-[11px] font-medium ${
                              ORDER_STATUS_COLORS[order.status]
                            }`}
                          >
                            {ORDER_STATUS_LABELS[order.status]}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6">
          <div className="flex items-center justify-between pb-4">
            <div className="flex items-center gap-1.5">
              <AlertTriangle strokeWidth={1.5} className="h-4 w-4 text-amber-600" />
              <h2 className="text-base font-semibold text-[#222222]">
                Low Stock (&le; 5)
              </h2>
            </div>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-[#777B5A] hover:underline"
            >
              Manage
            </Link>
          </div>

          {stats.lowStockProducts.length === 0 ? (
            <p className="text-sm text-[#6B6860]">All garments well stocked.</p>
          ) : (
            <ul className="divide-y divide-[#F4F1EB] text-sm">
              {stats.lowStockProducts.map((p) => (
                <li
                  key={p._id}
                  className="flex items-center justify-between py-2.5 gap-2"
                >
                  <Link
                    href={`/admin/products/${p._id}/edit`}
                    className="truncate font-medium text-[#222222] hover:text-[#777B5A]"
                  >
                    {p.name}
                  </Link>
                  <span
                    className={`shrink-0 rounded-sm px-2 py-0.5 text-xs font-semibold ${
                      p.stock === 0
                        ? "bg-[#FDF6F6] text-[#9B3B3B]"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-normal text-[#222222]">
            THREADLY Admin Studio
          </h1>
          <p className="text-sm text-[#6B6860]">
            Monitor store revenue, order fulfillment, and garment inventory.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/orders?status=PENDING"
            className="rounded-md border border-[#E5E0D5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#222222] hover:border-[#222222]"
          >
            Pending Orders
          </Link>
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#222222] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F6F2] hover:bg-[#383838]"
          >
            <Plus strokeWidth={1.5} className="h-4 w-4" />
            Add Garment
          </Link>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-72 animate-pulse rounded-lg bg-[#EAE5DC]" />
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
