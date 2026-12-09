"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  checkoutSchema,
  type CheckoutInput,
} from "@/lib/validations/checkout.schema";
import { placeOrderAction } from "@/actions/order.actions";
import { useCartStore } from "@/lib/stores/cart.store";
import { useHydrated } from "@/hooks/use-store-hydration";
import { calculateShippingFee, formatCurrency } from "@/lib/utils";

export default function CheckoutPage() {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      addressLine: "",
      city: "",
      state: "",
      pincode: "",
    },
  });

  if (!hydrated) {
    return <div className="h-72 animate-pulse rounded-lg bg-[#EAE5DC]" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-[#E5E0D5] bg-white p-10 text-center space-y-4">
        <h1 className="font-display text-2xl font-normal text-[#222222]">
          Your bag is empty
        </h1>
        <p className="text-sm text-[#6B6860]">
          Add garments to your bag before proceeding to checkout.
        </p>
        <Link
          href="/products"
          className="inline-block rounded-md bg-[#222222] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] hover:bg-[#383838]"
        >
          Browse Apparel
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingFee = calculateShippingFee(subtotal);
  const total = subtotal + shippingFee;

  async function onSubmit(values: CheckoutInput) {
    setServerError(null);
    const res = await placeOrderAction(values);
    if (res && !res.success) {
      setServerError(res.message);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-normal text-[#222222]">
        Checkout
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-2 space-y-4 rounded-lg border border-[#E5E0D5] bg-white p-6"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#222222]">
            Shipping Address
          </h2>

          {serverError && (
            <p
              role="alert"
              className="rounded-md bg-[#FDF6F6] px-3 py-2 text-sm text-[#9B3B3B]"
            >
              {serverError}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="co-name"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
              >
                Full Name
              </label>
              <input
                id="co-name"
                type="text"
                {...register("fullName")}
                aria-describedby="co-name-error"
                className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
              />
              {errors.fullName && (
                <p
                  id="co-name-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9B3B3B]"
                >
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-phone"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
              >
                Phone Number
              </label>
              <input
                id="co-phone"
                type="tel"
                {...register("phone")}
                aria-describedby="co-phone-error"
                className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p
                  id="co-phone-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9B3B3B]"
                >
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="co-address"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
            >
              Address Line
            </label>
            <input
              id="co-address"
              type="text"
              {...register("addressLine")}
              aria-describedby="co-address-error"
              className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
            />
            {errors.addressLine && (
              <p
                id="co-address-error"
                role="alert"
                className="mt-1 text-xs text-[#9B3B3B]"
              >
                {errors.addressLine.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="co-city"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
              >
                City
              </label>
              <input
                id="co-city"
                type="text"
                {...register("city")}
                aria-describedby="co-city-error"
                className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
              />
              {errors.city && (
                <p
                  id="co-city-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9B3B3B]"
                >
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-state"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
              >
                State
              </label>
              <input
                id="co-state"
                type="text"
                {...register("state")}
                aria-describedby="co-state-error"
                className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
              />
              {errors.state && (
                <p
                  id="co-state-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9B3B3B]"
                >
                  {errors.state.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-pincode"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
              >
                Pincode / ZIP
              </label>
              <input
                id="co-pincode"
                type="text"
                {...register("pincode")}
                aria-describedby="co-pincode-error"
                className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
              />
              {errors.pincode && (
                <p
                  id="co-pincode-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9B3B3B]"
                >
                  {errors.pincode.message}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] p-4">
            <p className="text-sm font-semibold text-[#222222]">Payment Method</p>
            <p className="mt-1 text-xs text-[#6B6860]">
              Cash on Delivery (COD) — Pay in cash when your order arrives.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-[#222222] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#383838] disabled:opacity-50"
          >
            {isSubmitting ? "Placing Order..." : "Place Order (Cash on Delivery)"}
          </button>
        </form>

        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 h-fit space-y-4">
          <h2 className="font-display text-2xl font-normal text-[#222222]">
            Order Summary
          </h2>
          <ul className="divide-y divide-[#F4F1EB] text-sm">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.variant}`}
                className="flex justify-between py-2.5 gap-2"
              >
                <div>
                  <p className="font-medium text-[#222222]">{item.name}</p>
                  <p className="text-xs text-[#6B6860]">
                    {item.variant} &times; {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-[#222222]">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 border-t border-[#E5E0D5] pt-3 text-sm">
            <div className="flex justify-between text-[#6B6860]">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#6B6860]">
              <span>Shipping</span>
              <span>
                {shippingFee === 0 ? "Complimentary" : formatCurrency(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E5E0D5] pt-2 text-base font-semibold text-[#222222]">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
