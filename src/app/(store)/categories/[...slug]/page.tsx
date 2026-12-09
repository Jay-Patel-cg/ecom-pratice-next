import Link from "next/link";
import { listProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function CategorySlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const category = slug[0];
  const subCategory = slug[1];

  const { products, total } = await listProducts({
    category,
    subCategory,
    limit: 24,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E5E0D5] pb-5">
        <div>
          <nav className="text-xs text-[#6B6860] space-x-1.5">
            <Link href="/categories" className="hover:text-[#222222] hover:underline">
              Collections
            </Link>
            <span>/</span>
            <Link
              href={`/categories/${category}`}
              className="capitalize hover:text-[#222222] hover:underline"
            >
              {category}
            </Link>
            {subCategory && (
              <>
                <span>/</span>
                <span className="capitalize font-medium text-[#222222]">
                  {subCategory.replace(/-/g, " ")}
                </span>
              </>
            )}
          </nav>
          <h1 className="font-display mt-1.5 text-3xl font-normal capitalize text-[#222222] sm:text-4xl">
            {subCategory
              ? `${category} — ${subCategory.replace(/-/g, " ")}`
              : category}
          </h1>
          <p className="mt-0.5 text-xs text-[#6B6860]">
            {total} {total === 1 ? "piece" : "pieces"} in collection
          </p>
        </div>

        <Link
          href={`/products?category=${encodeURIComponent(category)}${
            subCategory ? `&subCategory=${encodeURIComponent(subCategory)}` : ""
          }`}
          className="rounded-md border border-[#E5E0D5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#222222] transition-colors hover:border-[#222222]"
        >
          Filter in Shop
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-12 text-center">
          <p className="text-base font-medium text-[#222222]">
            No garments in this collection yet.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-md bg-[#222222] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] hover:bg-[#383838]"
          >
            Browse All Apparel
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
