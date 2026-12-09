import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Layers,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { listProducts, getFilterMetadata } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const [{ products: featured, total }, { products: newest }, metadata] =
    await Promise.all([
      listProducts({ sort: "rating", limit: 8 }),
      listProducts({ sort: "newest", limit: 8 }),
      getFilterMetadata(),
    ]);

  return (
    <div className="space-y-16 pb-20">
      {error === "access-denied" && (
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <div
            role="alert"
            className="rounded-md border border-[#D8B4B4] bg-[#FDF6F6] px-4 py-3 text-sm font-medium text-[#8B3A3A]"
          >
            Access denied: Administrator privileges are required to view the
            admin studio.
          </div>
        </div>
      )}

      {/* Editorial Hero Section */}
      <section className="border-b border-[#E5E0D5] bg-[#F8F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#777B5A]">
                THREADLY Capsule &nbsp;&middot;&nbsp; {total} Wardrobe Pieces
              </p>

              <h1 className="font-display text-5xl font-normal leading-[1.04] tracking-tight text-[#222222] sm:text-6xl lg:text-[66px]">
                Wear Your Story.
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-[#6B6860] sm:text-[17px]">
                Elevated everyday garments crafted in breathable organic cotton,
                washed linen, and relaxed tailoring. Minimal silhouettes made to
                move effortlessly through every season.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#222222] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#383838]"
                >
                  Shop Now
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 rounded-md border border-[#C9C1B2] bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#222222] transition-colors hover:border-[#222222]"
                >
                  Browse Collections
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E0D5] bg-[#F4F1EB] sm:aspect-[16/11] lg:aspect-[5/4]">
                <Image
                  src="/images/hero-fashion.jpg"
                  alt="THREADLY contemporary clothing lookbook"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#E5E0D5] rounded-lg border border-[#E5E0D5] bg-white sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="flex items-start gap-3.5 p-5">
            <Truck strokeWidth={1.5} className="h-5 w-5 shrink-0 text-[#777B5A] mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#222222]">
                Free Shipping Over $100
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6860]">
                Flat $10 delivery on smaller orders with Cash on Delivery.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-5">
            <RefreshCw strokeWidth={1.5} className="h-5 w-5 shrink-0 text-[#777B5A] mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#222222]">
                7-Day Easy Returns
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6860]">
                Effortless return requests directly from your order history.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-5">
            <ShieldCheck strokeWidth={1.5} className="h-5 w-5 shrink-0 text-[#777B5A] mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#222222]">
                Verified Fit Reviews
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6860]">
                Authentic sizing and fabric notes from verified customers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-5">
            <Layers strokeWidth={1.5} className="h-5 w-5 shrink-0 text-[#777B5A] mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#222222]">
                Natural Materials
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6860]">
                Combed organic cotton, Belgian linen, and heavyweight fleece.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D5] pb-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
              Curated Wardrobe
            </p>
            <h2 className="font-display mt-1 text-3xl font-normal text-[#222222] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#222222] transition-colors hover:text-[#777B5A]"
          >
            All Collections
            <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metadata.categoryTree.map((cat) => (
            <Link
              key={cat.category}
              href={`/categories/${cat.category}`}
              className="group flex flex-col justify-between rounded-lg border border-[#E5E0D5] bg-white p-6 transition-colors duration-300 hover:border-[#777B5A]"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-2xl font-normal capitalize text-[#222222] transition-colors group-hover:text-[#777B5A]">
                  {cat.category}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#8C867B]">
                  {cat.count} {cat.count === 1 ? "piece" : "pieces"}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#F4F1EB] pt-3">
                <p className="line-clamp-1 text-xs capitalize text-[#6B6860]">
                  {cat.subCategories.join(" · ")}
                </p>
                <ArrowRight
                  strokeWidth={1.5}
                  className="h-4 w-4 shrink-0 text-[#8C867B] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#777B5A]"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Collection */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D5] pb-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
              Customer Favorites
            </p>
            <h2 className="font-display mt-1 text-3xl font-normal text-[#222222] sm:text-4xl">
              Signature Essentials
            </h2>
          </div>
          <Link
            href="/products?sort=rating"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#222222] transition-colors hover:text-[#777B5A]"
          >
            View Top Rated
            <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Brand Note */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg bg-[#222222] px-6 py-10 text-[#F8F6F2] sm:px-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A9AE8D]">
              The THREADLY Philosophy
            </p>
            <h2 className="font-display text-3xl font-normal leading-snug sm:text-4xl">
              Quiet confidence, designed to outlast fleeting trends.
            </h2>
            <p className="text-sm leading-relaxed text-[#C2BDB2]">
              Every garment is cut for relaxed comfort, neutral versatility, and
              dependable daily wear—from crisp morning linen to heavyweight knitwear.
            </p>
          </div>
          <Link
            href="/about"
            className="shrink-0 rounded-md border border-[#F8F6F2]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:border-[#F8F6F2] hover:bg-[#F8F6F2] hover:text-[#222222]"
          >
            Our Craft
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D5] pb-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
              Just In
            </p>
            <h2 className="font-display mt-1 text-3xl font-normal text-[#222222] sm:text-4xl">
              Latest Arrivals
            </h2>
          </div>
          <Link
            href="/products?sort=newest"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#222222] transition-colors hover:text-[#777B5A]"
          >
            Shop All Apparel
            <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
