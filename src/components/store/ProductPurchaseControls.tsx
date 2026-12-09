"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";
import { WishlistButton } from "@/components/store/WishlistButton";
import type { ProductDTO } from "@/types";
import { cn } from "@/lib/utils";

export function ProductPurchaseControls({ product }: { product: ProductDTO }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const variants =
    product.variants.length > 0 ? product.variants : ["Standard"];
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const outOfStock = product.stock <= 0;

  function handleAddToCart() {
    if (outOfStock) return;
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "/images/logo.svg",
      variant: selectedVariant,
      quantity,
      stock: product.stock,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  }

  return (
    <div className="space-y-6 border-t border-[#E5E0D5] pt-6">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
            Select Size / Option
          </span>
          <span className="text-xs font-medium text-[#222222]">
            {selectedVariant}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {variants.map((variant) => (
            <button
              key={variant}
              type="button"
              onClick={() => setSelectedVariant(variant)}
              className={cn(
                "min-w-12 rounded-md border px-4 py-2 text-xs font-medium tracking-wide transition-colors",
                selectedVariant === variant
                  ? "border-[#222222] bg-[#222222] text-[#F8F6F2]"
                  : "border-[#E5E0D5] bg-white text-[#292929] hover:border-[#777B5A]"
              )}
            >
              {variant}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
          Quantity
        </span>
        <div className="mt-2.5 flex items-center gap-4">
          <div className="inline-flex items-center rounded-md border border-[#E5E0D5] bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={outOfStock || quantity <= 1}
              aria-label="Decrease quantity"
              className="p-2.5 text-[#6B6860] transition-colors hover:text-[#222222] disabled:opacity-40"
            >
              <Minus strokeWidth={1.5} className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-10 text-center text-sm font-medium text-[#222222]">
              {outOfStock ? 0 : quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuantity((q) => Math.min(product.stock, q + 1))
              }
              disabled={outOfStock || quantity >= product.stock}
              aria-label="Increase quantity"
              className="p-2.5 text-[#6B6860] transition-colors hover:text-[#222222] disabled:opacity-40"
            >
              <Plus strokeWidth={1.5} className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="text-xs text-[#6B6860]">
            {outOfStock
              ? "Currently unavailable"
              : `${product.stock} pieces available`}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={outOfStock}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-md px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
            outOfStock
              ? "cursor-not-allowed bg-[#E5E0D5] text-[#8C867B]"
              : addedFeedback
              ? "bg-[#777B5A] text-[#F8F6F2]"
              : "bg-[#222222] text-[#F8F6F2] hover:bg-[#383838]"
          )}
        >
          {addedFeedback ? (
            <>
              <Check strokeWidth={1.5} className="h-4 w-4" />
              Added to Bag
            </>
          ) : (
            <>
              <ShoppingBag strokeWidth={1.5} className="h-4 w-4" />
              {outOfStock ? "Out of Stock" : "Add to Bag"}
            </>
          )}
        </button>

        <WishlistButton productId={product._id} className="h-11 w-11 rounded-md" />
      </div>

      <button
        type="button"
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#6B6860] transition-colors hover:text-[#222222]"
      >
        <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" />
        Back to previous page
      </button>
    </div>
  );
}
