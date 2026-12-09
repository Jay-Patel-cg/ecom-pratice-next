"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";
import { useHydrated } from "@/hooks/use-store-hydration";

export function CartBadge() {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label="Shopping cart"
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-[#292929] transition-colors hover:bg-[#EAE5DC]/70 hover:text-[#222222]"
    >
      <ShoppingBag strokeWidth={1.5} className="h-[18px] w-[18px]" />
      {hydrated && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#777B5A] px-1 text-[10px] font-semibold text-[#F8F6F2]">
          {count}
        </span>
      )}
    </Link>
  );
}
