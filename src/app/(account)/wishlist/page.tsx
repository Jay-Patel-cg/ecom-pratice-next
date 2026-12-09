"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
import { useHydrated } from "@/hooks/use-store-hydration";
import type { ProductDTO } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function WishlistPage() {
  const hydrated = useHydrated();
  const productIds = useWishlistStore((s) => s.productIds);
  const remove = useWishlistStore((s) => s.remove);

  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!hydrated || productIds.length === 0) return;

    let cancelled = false;
    Promise.all(
      productIds.map((id) =>
        fetch(`/api/products/${id}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => (data?.product as ProductDTO) ?? null)
          .catch(() => null)
      )
    ).then((results) => {
      if (!cancelled) {
        setProducts(results.filter((p): p is ProductDTO => p !== null));
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [hydrated, productIds]);

  const visibleProducts =
    productIds.length === 0
      ? []
      : products.filter((p) => productIds.includes(p._id));

  if (!hydrated || (productIds.length > 0 && loading && visibleProducts.length === 0)) {
    return <div className="h-64 animate-pulse rounded-lg bg-[#EAE5DC]" />;
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-normal text-[#222222]">
        Saved Items
      </h1>

      {visibleProducts.length === 0 ? (
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-12 text-center space-y-3">
          <Heart strokeWidth={1.25} className="mx-auto h-10 w-10 text-[#B8B2A6]" />
          <p className="font-medium text-[#222222]">
            Your wishlist is empty
          </p>
          <Link
            href="/products"
            className="inline-block rounded-md bg-[#222222] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] hover:bg-[#383838]"
          >
            Explore Apparel
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <div
              key={product._id}
              className="rounded-lg border border-[#E5E0D5] bg-white p-4 space-y-3"
            >
              <Link
                href={`/products/${product._id}`}
                className="relative block aspect-[3/4] overflow-hidden rounded-md bg-[#F8F6F2]"
              >
                <Image
                  src={product.images[0] || "/images/logo.svg"}
                  alt={product.name}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </Link>
              <div>
                <Link
                  href={`/products/${product._id}`}
                  className="font-medium text-[#222222] hover:text-[#777B5A] line-clamp-1"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-sm font-semibold text-[#222222]">
                  {formatCurrency(product.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => remove(product._id)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#E5E0D5] py-2 text-xs font-medium text-[#9B3B3B] transition-colors hover:border-[#9B3B3B] hover:bg-[#FDF6F6]"
              >
                <Trash2 strokeWidth={1.5} className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
