import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ProductDTO } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { WishlistButton } from "@/components/store/WishlistButton";

export function ProductCard({ product }: { product: ProductDTO }) {
  const imageSrc = product.images[0] || "/images/logo.svg";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-[#E5E0D5] bg-white transition-colors duration-300 hover:border-[#BFB7A8]">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F8F6F2]">
        <Link href={`/products/${product._id}`} className="block h-full w-full">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <div className="absolute right-3 top-3">
          <WishlistButton productId={product._id} />
        </div>

        {product.stock === 0 ? (
          <span className="absolute left-3 top-3 rounded-sm bg-[#222222]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F8F6F2]">
            Sold Out
          </span>
        ) : product.stock <= 5 ? (
          <span className="absolute left-3 top-3 rounded-sm bg-[#777B5A] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#F8F6F2]">
            Only {product.stock} Left
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em]">
          <span className="font-medium text-[#777B5A]">{product.brand}</span>
          <span className="capitalize text-[#8C867B]">{product.category}</span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-1.5 line-clamp-2 text-[15px] font-medium leading-snug text-[#222222] transition-colors group-hover:text-[#777B5A]"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-1 text-xs capitalize text-[#6B6860]">
          {product.variants.length > 0
            ? `${product.variants.length} sizes · ${product.subCategory}`
            : product.subCategory}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#F4F1EB] pt-3 mt-4">
          <span className="text-[15px] font-semibold text-[#222222]">
            {formatCurrency(product.price)}
          </span>
          <div className="flex items-center gap-1 text-xs text-[#6B6860]">
            <Star
              strokeWidth={1.5}
              className="h-3.5 w-3.5 fill-[#777B5A] text-[#777B5A]"
            />
            <span className="font-medium text-[#292929]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[#8C867B]">({product.numReviews})</span>
          </div>
        </div>
      </div>
    </article>
  );
}
