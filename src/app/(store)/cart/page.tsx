"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";
import { useHydrated } from "@/hooks/use-store-hydration";
import { calculateShippingFee, formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const hydrated = useHydrated();

  const items = useCartStore((s) => s.items);
  const increaseQuantity = useCartStore((s) => s.increaseQuantity);
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-lg bg-[#EAE5DC]" />
      </div>
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee = calculateShippingFee(subtotal);
  const total = subtotal + shippingFee;

  function handleCheckout() {
    if (status === "loading") return;
    if (!session?.user) {
      router.push("/login?callbackUrl=/checkout");
    } else {
      router.push("/checkout");
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex items-end justify-between border-b border-[#E5E0D5] pb-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
            Your Selection
          </p>
          <h1 className="font-display mt-1 text-3xl font-normal text-[#222222] sm:text-4xl">
            Shopping Bag
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium uppercase tracking-[0.1em] text-[#9B3B3B] hover:underline"
          >
            Clear Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-14 text-center space-y-4">
          <ShoppingBag strokeWidth={1.25} className="mx-auto h-11 w-11 text-[#B8B2A6]" />
          <h2 className="font-display text-2xl font-normal text-[#222222]">
            Your bag is empty
          </h2>
          <p className="text-sm text-[#6B6860]">
            Explore our latest garments and wardrobe essentials to begin.
          </p>
          <Link
            href="/products"
            className="inline-block rounded-md bg-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#383838]"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex flex-col gap-4 rounded-lg border border-[#E5E0D5] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="relative h-28 w-22 shrink-0 overflow-hidden rounded-md bg-[#F8F6F2]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 space-y-1">
                  <Link
                    href={`/products/${item.productId}`}
                    className="text-[15px] font-medium text-[#222222] transition-colors hover:text-[#777B5A]"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#6B6860]">
                    Option: {item.variant}
                  </p>
                  <p className="text-sm font-semibold text-[#222222]">
                    {formatCurrency(item.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-md border border-[#E5E0D5] bg-[#F8F6F2]">
                    <button
                      type="button"
                      onClick={() =>
                        decreaseQuantity(item.productId, item.variant)
                      }
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                      className="p-2 text-[#6B6860] hover:text-[#222222] disabled:opacity-40"
                    >
                      <Minus strokeWidth={1.5} className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-medium text-[#222222]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        increaseQuantity(item.productId, item.variant)
                      }
                      disabled={item.quantity >= item.stock}
                      aria-label="Increase quantity"
                      className="p-2 text-[#6B6860] hover:text-[#222222] disabled:opacity-40"
                    >
                      <Plus strokeWidth={1.5} className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#222222]">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.variant)}
                      aria-label={`Remove ${item.name}`}
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#9B3B3B] hover:underline"
                    >
                      <Trash2 strokeWidth={1.5} className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 h-fit space-y-5">
            <h2 className="font-display text-2xl font-normal text-[#222222]">
              Order Summary
            </h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-[#6B6860]">
                <span>Subtotal</span>
                <span className="text-[#292929]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#6B6860]">
                <span>Shipping</span>
                <span className="text-[#292929]">
                  {shippingFee === 0 ? "Complimentary" : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5E0D5] pt-3 text-base font-semibold text-[#222222]">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-md bg-[#222222] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#383838]"
            >
              Proceed to Checkout
            </button>
            <p className="text-center text-xs text-[#6B6860]">
              Complimentary shipping on orders over $100 · Cash on Delivery
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
