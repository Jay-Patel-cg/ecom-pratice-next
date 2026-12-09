"use client";

import { Heart } from "lucide-react";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
import { useHydrated } from "@/hooks/use-store-hydration";
import { cn } from "@/lib/utils";

export function WishlistButton({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const hydrated = useHydrated();
  const productIds = useWishlistStore((s) => s.productIds);
  const toggle = useWishlistStore((s) => s.toggle);

  const wishlisted = hydrated && productIds.includes(productId);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
      }}
      aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={wishlisted}
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-[#E5E0D5] bg-[#F8F6F2]/90 p-2 text-[#292929] backdrop-blur-xs transition-colors hover:border-[#777B5A] hover:bg-white hover:text-[#222222]",
        wishlisted && "border-[#777B5A] bg-[#F8F6F2] text-[#777B5A]",
        className
      )}
    >
      <Heart
        strokeWidth={1.5}
        className={cn("h-4 w-4", wishlisted && "fill-[#777B5A] text-[#777B5A]")}
      />
    </button>
  );
}
