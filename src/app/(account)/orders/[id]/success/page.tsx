import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { ClearCartOnMount } from "@/components/orders/ClearCartOnMount";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({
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
    <div className="rounded-lg border border-[#E5E0D5] bg-white p-8 space-y-6">
      <ClearCartOnMount />

      <div className="text-center space-y-2">
        <CheckCircle2 strokeWidth={1.5} className="mx-auto h-12 w-12 text-[#777B5A]" />
        <h1 className="font-display text-3xl font-normal text-[#222222]">
          Order Placed Successfully
        </h1>
        <p className="text-sm text-[#6B6860]">
          Order Number:{" "}
          <span className="font-semibold text-[#222222]">{order.orderNumber}</span>{" "}
          &bull; Status:{" "}
          <span className="font-medium text-[#777B5A]">Pending</span>
        </p>
      </div>

      <div className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] p-5 space-y-3 text-sm">
        <h2 className="font-semibold text-[#222222]">Order Summary</h2>
        <ul className="space-y-1.5">
          {order.items.map((item, idx) => (
            <li key={idx} className="flex justify-between text-[#292929]">
              <span>
                {item.name} ({item.variant}) &times; {item.quantity}
              </span>
              <span className="font-semibold">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-[#E5E0D5] pt-2 font-semibold text-[#222222]">
          <span>Total (Cash on Delivery)</span>
          <span>{formatCurrency(order.total)}</span>
        </div>
      </div>

      <div className="rounded-md border border-[#E5E0D5] p-5 text-sm space-y-1">
        <h2 className="font-semibold text-[#222222]">Shipping Address</h2>
        <p className="text-[#292929]">{order.shippingAddress.fullName}</p>
        <p className="text-[#6B6860]">{order.shippingAddress.addressLine}</p>
        <p className="text-[#6B6860]">
          {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
          {order.shippingAddress.pincode}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href={`/orders/${order._id}`}
          className="rounded-md bg-[#222222] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] hover:bg-[#383838]"
        >
          View Order
        </Link>
        <Link
          href="/products"
          className="rounded-md border border-[#E5E0D5] bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#222222] hover:border-[#222222]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
