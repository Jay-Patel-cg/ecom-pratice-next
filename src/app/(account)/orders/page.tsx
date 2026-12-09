import Link from "next/link";
import { requireUser } from "@/lib/auth-helpers";
import { listUserOrders } from "@/lib/services/order.service";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
} from "@/lib/order-status";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const TABS = [
  { key: "ALL", label: "All" },
  { key: "ACTIVE", label: "Active" },
  { key: "DELIVERED", label: "Delivered" },
  { key: "CANCELLED", label: "Cancelled" },
  { key: "RETURNS", label: "Returns" },
];

export default async function MyOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await requireUser("/orders");
  const { status = "ALL" } = await searchParams;
  const orders = await listUserOrders(user.id, status);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-normal text-[#222222]">
          My Orders
        </h1>
        <p className="text-sm text-[#6B6860]">
          Track your shipments, cancel pending orders, or request returns.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "ALL" ? "/orders" : `/orders?status=${tab.key}`}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
              status === tab.key
                ? "bg-[#222222] text-[#F8F6F2]"
                : "border border-[#E5E0D5] bg-white text-[#292929] hover:border-[#222222]"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-10 text-center space-y-3">
          <p className="font-medium text-[#222222]">No orders found</p>
          <Link
            href="/products"
            className="inline-block rounded-md bg-[#222222] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] hover:bg-[#383838]"
          >
            Browse Apparel
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order._id}
              href={`/orders/${order._id}`}
              className="block rounded-lg border border-[#E5E0D5] bg-white p-5 transition-colors hover:border-[#777B5A]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-[#222222]">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#6B6860]">
                    Placed on {formatDate(order.createdAt)} &bull;{" "}
                    {order.items.reduce((s, i) => s + i.quantity, 0)} items
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-sm border px-2.5 py-1 text-[11px] font-medium ${
                      ORDER_STATUS_COLORS[order.status]
                    }`}
                  >
                    {ORDER_STATUS_LABELS[order.status]}
                  </span>
                  <span className="text-base font-semibold text-[#222222]">
                    {formatCurrency(order.total)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
