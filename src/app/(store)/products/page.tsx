import Link from "next/link";
import { listProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
    category?: string;
    subCategory?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}) {
  const sp = await searchParams;
  const currentPage = sp.page ? Math.max(1, Number(sp.page)) : 1;

  const { products, total, page, totalPages } = await listProducts({
    search: sp.search,
    category: sp.category,
    subCategory: sp.subCategory,
    brand: sp.brand,
    minPrice: sp.minPrice ? Number(sp.minPrice) : undefined,
    maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined,
    sort: sp.sort,
    page: currentPage,
    limit: 12,
  });

  function buildPageHref(targetPage: number) {
    const params = new URLSearchParams();
    if (sp.search) params.set("search", sp.search);
    if (sp.sort) params.set("sort", sp.sort);
    if (sp.category) params.set("category", sp.category);
    if (sp.subCategory) params.set("subCategory", sp.subCategory);
    if (sp.brand) params.set("brand", sp.brand);
    if (sp.minPrice) params.set("minPrice", sp.minPrice);
    if (sp.maxPrice) params.set("maxPrice", sp.maxPrice);
    params.set("page", String(targetPage));
    return `/products?${params.toString()}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E5E0D5] pb-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#777B5A]">
            Collection
          </p>
          <h1 className="font-display mt-1 text-3xl font-normal capitalize text-[#222222]">
            {sp.category
              ? `${sp.category}${sp.subCategory ? ` / ${sp.subCategory.replace(/-/g, " ")}` : ""}`
              : sp.search
              ? `Results for "${sp.search}"`
              : "All Apparel"}
          </h1>
          <p className="mt-0.5 text-xs text-[#6B6860]">
            Showing {products.length} of {total} garments
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-12 text-center">
          <p className="text-base font-medium text-[#222222]">
            No garments matched your current filters.
          </p>
          <p className="mt-1 text-sm text-[#6B6860]">
            Try clearing your search or selecting another category.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-md bg-[#222222] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] transition-colors hover:bg-[#383838]"
          >
            View All Apparel
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          {page > 1 && (
            <Link
              href={buildPageHref(page - 1)}
              className="rounded-md border border-[#E5E0D5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#222222] transition-colors hover:border-[#222222]"
            >
              Previous
            </Link>
          )}
          <span className="px-3 text-xs font-medium text-[#6B6860]">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={buildPageHref(page + 1)}
              className="rounded-md border border-[#E5E0D5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#222222] transition-colors hover:border-[#222222]"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
