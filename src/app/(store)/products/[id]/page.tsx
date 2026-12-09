import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, RefreshCw, ShieldCheck, Star, Truck } from "lucide-react";
import {
  getProductById,
  getRelatedProducts,
  listProducts,
} from "@/lib/services/product.service";
import {
  getProductReviews,
  hasUserPurchasedProduct,
} from "@/lib/services/review.service";
import { getCurrentUser } from "@/lib/auth-helpers";
import { ProductPurchaseControls } from "@/components/store/ProductPurchaseControls";
import { ProductCard } from "@/components/store/ProductCard";
import { ReviewForm } from "@/components/store/ReviewForm";
import { formatCurrency, formatDate } from "@/lib/utils";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const { products } = await listProducts({ limit: 12 });
    return products.map((p) => ({ id: p._id }));
  } catch {
    return [];
  }
}

async function ReviewsSection({ productId }: { productId: string }) {
  const [reviews, user] = await Promise.all([
    getProductReviews(productId),
    getCurrentUser(),
  ]);

  const canReview = user
    ? await hasUserPurchasedProduct(user.id, productId)
    : false;

  const existingReview = user
    ? reviews.find(
        (r) => typeof r.user === "object" && r.user._id === user.id
      ) ?? null
    : null;

  return (
    <section className="space-y-6 border-t border-[#E5E0D5] pt-10">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-normal text-[#222222]">
          Customer Reviews ({reviews.length})
        </h2>
      </div>

      {user ? (
        canReview ? (
          <ReviewForm productId={productId} existingReview={existingReview} />
        ) : (
          <div className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] p-4 text-sm text-[#6B6860]">
            Only customers who have received this garment (Delivered order) can
            leave a verified review.
          </div>
        )
      ) : (
        <div className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] p-4 text-sm text-[#6B6860]">
          Please{" "}
          <Link href="/login" className="font-medium text-[#222222] underline">
            sign in
          </Link>{" "}
          to share a review if you have purchased this piece.
        </div>
      )}

      {reviews.length === 0 ? (
        <p className="text-sm text-[#6B6860]">
          No reviews yet. Be the first verified buyer to review this garment.
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => {
            const reviewerName =
              typeof review.user === "object" ? review.user.name : "Customer";
            return (
              <div
                key={review._id}
                className="rounded-lg border border-[#E5E0D5] bg-white p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-[#222222]">
                      {reviewerName}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#777B5A]/12 px-2 py-0.5 text-[11px] font-medium text-[#5A5E42]">
                      <CheckCircle2 strokeWidth={1.5} className="h-3 w-3" />
                      Verified Purchase
                    </span>
                  </div>
                  <span className="text-xs text-[#8C867B]">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      strokeWidth={1.5}
                      className={`h-3.5 w-3.5 ${
                        i < review.rating
                          ? "fill-[#777B5A] text-[#777B5A]"
                          : "text-[#E5E0D5]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#292929]">
                  {review.comment}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

async function RelatedProductsSection({
  category,
  excludeId,
}: {
  category: string;
  excludeId: string;
}) {
  const related = await getRelatedProducts(category, excludeId, 3);
  if (related.length === 0) return null;

  return (
    <section className="space-y-5 border-t border-[#E5E0D5] pt-10">
      <h2 className="font-display text-2xl font-normal text-[#222222]">
        Pairs Well With
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {related.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const mainImage = product.images[0] || "/images/logo.svg";

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 gap-8 rounded-lg border border-[#E5E0D5] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-3 lg:col-span-6">
          <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#F8F6F2]">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2.5">
              {product.images.slice(0, 4).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] overflow-hidden rounded-md border border-[#E5E0D5] bg-[#F8F6F2]"
                >
                  <Image
                    src={img}
                    alt={`${product.name} detail ${i + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col space-y-5 lg:col-span-6">
          <div>
            <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#777B5A]">
              <span>{product.brand}</span>
              <span className="text-[#C5BEB0]">&middot;</span>
              <Link
                href={`/categories/${product.category}`}
                className="capitalize hover:underline"
              >
                {product.category}
              </Link>
              <span className="text-[#C5BEB0]">/</span>
              <span className="capitalize text-[#6B6860]">
                {product.subCategory.replace(/-/g, " ")}
              </span>
            </nav>

            <h1 className="font-display mt-2.5 text-3xl font-normal leading-tight text-[#222222] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 text-sm font-medium text-[#292929]">
                <Star
                  strokeWidth={1.5}
                  className="h-4 w-4 fill-[#777B5A] text-[#777B5A]"
                />
                <span>{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-[#6B6860]">
                ({product.numReviews} verified reviews)
              </span>
              <span
                className={`ml-auto rounded-sm px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.1em] ${
                  product.stock > 0
                    ? "bg-[#777B5A]/15 text-[#4E5238]"
                    : "bg-[#222222] text-[#F8F6F2]"
                }`}
              >
                {product.stock > 0 ? "In Stock" : "Sold Out"}
              </span>
            </div>
          </div>

          <p className="text-2xl font-semibold tracking-tight text-[#222222]">
            {formatCurrency(product.price)}
          </p>

          <p className="text-sm leading-relaxed text-[#6B6860]">
            {product.description}
          </p>

          <ProductPurchaseControls product={product} />

          <div className="grid grid-cols-1 gap-2.5 border-t border-[#F4F1EB] pt-5 text-xs text-[#6B6860] sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Truck strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#777B5A]" />
              <span>Free delivery over $100</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#777B5A]" />
              <span>7-day easy returns</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#777B5A]" />
              <span>Cash on Delivery</span>
            </div>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-40 animate-pulse rounded-lg bg-[#EAE5DC]" />
        }
      >
        <ReviewsSection productId={product._id} />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-48 animate-pulse rounded-lg bg-[#EAE5DC]" />
        }
      >
        <RelatedProductsSection
          category={product.category}
          excludeId={product._id}
        />
      </Suspense>
    </div>
  );
}
