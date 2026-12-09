import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
} from "@/lib/order-status";
import { OrderStatusActions } from "@/components/orders/OrderStatusActions";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser("/orders");
  const { id } = await params;

  const order = await getOrderById(id, { id: user.id, role: user.role });
  if (!order) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E0D5] bg-white p-6">
        <div>
          <Link
            href="/orders"
            className="text-xs font-medium uppercase tracking-[0.1em] text-[#777B5A] hover:underline"
          >
            &larr; Back to My Orders
          </Link>
          <h1 className="font-display mt-1 text-3xl font-normal text-[#222222]">
            Order {order.orderNumber}
          </h1>
          <p className="text-xs text-[#6B6860]">
            Placed on {formatDateTime(order.createdAt)} &bull; Cash on Delivery
          </p>
        </div>

        <span
          className={`rounded-sm border px-3 py-1 text-xs font-semibold ${
            ORDER_STATUS_COLORS[order.status]
          }`}
        >
          {ORDER_STATUS_LABELS[order.status]}
        </span>
      </div>

      {/* User Actions: Cancel (PENDING/CONFIRMED) or Request Return (DELIVERED within 7 days) */}
      <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
          Available Actions
        </h2>
        <OrderStatusActions
          orderId={order._id}
          currentStatus={order.status}
          role="USER"
          deliveredAt={order.deliveredAt}
        />
        {order.status !== "PENDING" &&
          order.status !== "CONFIRMED" &&
          order.status !== "DELIVERED" && (
            <p className="text-xs text-[#6B6860]">
              No actions available for this order status.
            </p>
          )}
      </div>

      {/* Items */}
      <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-4">
        <h2 className="font-display text-2xl font-normal text-[#222222]">
          Garments
        </h2>
        <div className="divide-y divide-[#F4F1EB]">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 py-3">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-[#F8F6F2]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <Link
                  href={`/products/${item.product}`}
                  className="text-sm font-medium text-[#222222] hover:text-[#777B5A]"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-[#6B6860]">
                  Option: {item.variant} &bull; Qty: {item.quantity}
                </p>
              </div>
              <p className="text-sm font-semibold text-[#222222]">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E5E0D5] pt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-[#6B6860]">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-[#6B6860]">
            <span>Shipping Fee</span>
            <span>
              {order.shippingFee === 0
                ? "Complimentary"
                : formatCurrency(order.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between pt-2 text-base font-semibold text-[#222222]">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Shipping & Timeline */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-2 text-sm">
          <h2 className="font-display text-xl font-normal text-[#222222]">
            Shipping Address
          </h2>
          <p className="font-medium text-[#222222]">
            {order.shippingAddress.fullName}
          </p>
          <p className="text-[#6B6860]">{order.shippingAddress.addressLine}</p>
          <p className="text-[#6B6860]">
            {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
            {order.shippingAddress.pincode}
          </p>
          <p className="text-[#6B6860]">Phone: {order.shippingAddress.phone}</p>
        </div>

        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-3">
          <h2 className="font-display text-xl font-normal text-[#222222]">
            Status Timeline
          </h2>
          <ol className="space-y-3 border-l-2 border-[#E5E0D5] pl-4">
            {order.statusHistory.map((entry, idx) => (
              <li key={idx} className="space-y-0.5">
                <p className="text-xs font-semibold text-[#222222]">
                  {ORDER_STATUS_LABELS[entry.status]} ({entry.role})
                </p>
                {entry.note && (
                  <p className="text-xs text-[#6B6860]">Note: {entry.note}</p>
                )}
                <p className="text-[11px] text-[#8C867B]">
                  {formatDateTime(entry.changedAt)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
