import Link from "next/link";
import { listAdminOrders } from "@/lib/services/order.service";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
} from "@/lib/order-status";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const STATUS_TABS = [
  { key: "PENDING", label: "Pending" },
  { key: "CONFIRMED", label: "Confirmed" },
  { key: "SHIPPED", label: "Shipped" },
  { key: "DELIVERED", label: "Delivered" },
  { key: "RETURN_REQUESTED", label: "Return Requested" },
  { key: "RETURNED", label: "Returned" },
  { key: "CANCELLED", label: "Cancelled" },
  { key: "REJECTED", label: "Rejected" },
  { key: "ALL", label: "All" },
];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const status = sp.status ?? "PENDING";
  const search = sp.search ?? "";
  const page = sp.page ? Math.max(1, Number(sp.page)) : 1;

  const { orders, total, totalPages } = await listAdminOrders({
    status,
    search,
    page,
    limit: 15,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-normal text-[#222222]">
            Order Management
          </h1>
          <p className="text-sm text-[#6B6860]">{total} orders matching filter</p>
        </div>

        <form method="GET" action="/admin/orders" className="flex gap-2">
          <input type="hidden" name="status" value={status} />
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Order # or customer email..."
            className="rounded-md border border-[#E5E0D5] bg-white px-3 py-1.5 text-sm text-[#292929] focus:border-[#222222] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-[#222222] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F6F2] hover:bg-[#383838]"
          >
            Search
          </button>
        </form>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {STATUS_TABS.map((tab) => (
          <Link
            key={tab.key}
            href={`/admin/orders?status=${tab.key}${
              search ? `&search=${encodeURIComponent(search)}` : ""
            }`}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              status === tab.key
                ? "bg-[#222222] text-[#F8F6F2]"
                : "border border-[#E5E0D5] bg-white text-[#292929] hover:border-[#222222]"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#E5E0D5] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F8F6F2] text-xs font-semibold uppercase text-[#6B6860]">
              <th className="px-4 py-3">Order #</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EB]">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-[#6B6860]"
                >
                  No orders found for this filter.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const customer =
                  typeof order.user === "object"
                    ? `${order.user.name} (${order.user.email})`
                    : "Customer";
                return (
                  <tr key={order._id} className="hover:bg-[#F8F6F2]">
                    <td className="px-4 py-3 font-semibold text-[#222222]">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-3 text-[#6B6860]">{customer}</td>
                    <td className="px-4 py-3 text-xs text-[#8C867B]">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-[#6B6860]">
                      {order.items.reduce((s, i) => s + i.quantity, 0)}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#222222]">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-sm border px-2.5 py-0.5 text-[11px] font-medium ${
                          ORDER_STATUS_COLORS[order.status]
                        }`}
                      >
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/orders/${order._id}`}
                        className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1 text-xs font-medium text-[#222222] hover:border-[#222222]"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={`/admin/orders?status=${status}&page=${page - 1}`}
              className="rounded-md border border-[#E5E0D5] bg-white px-3 py-1.5 text-xs font-semibold text-[#222222]"
            >
              Previous
            </Link>
          )}
          <span className="text-xs text-[#6B6860]">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/admin/orders?status=${status}&page=${page + 1}`}
              className="rounded-md border border-[#E5E0D5] bg-white px-3 py-1.5 text-xs font-semibold text-[#222222]"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
