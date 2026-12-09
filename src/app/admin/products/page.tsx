import Image from "next/image";
import Link from "next/link";
import { Plus, Star } from "lucide-react";
import { listProducts, getFilterMetadata } from "@/lib/services/product.service";
import { AdminDeleteProductButton } from "@/components/admin/AdminDeleteProductButton";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const page = sp.page ? Math.max(1, Number(sp.page)) : 1;

  const [{ products, total, totalPages }, metadata] = await Promise.all([
    listProducts({
      search: sp.search,
      category: sp.category,
      page,
      limit: 12,
      includeInactive: true,
    }),
    getFilterMetadata(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-normal text-[#222222]">
            Garments
          </h1>
          <p className="text-sm text-[#6B6860]">{total} total garments</p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#222222] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F6F2] hover:bg-[#383838]"
        >
          <Plus strokeWidth={1.5} className="h-4 w-4" />
          Add Garment
        </Link>
      </div>

      <form
        method="GET"
        action="/admin/products"
        className="flex flex-wrap gap-3 rounded-lg border border-[#E5E0D5] bg-white p-4"
      >
        <input
          type="text"
          name="search"
          defaultValue={sp.search ?? ""}
          placeholder="Search garments..."
          className="flex-1 min-w-[200px] rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
        />
        <select
          name="category"
          defaultValue={sp.category ?? ""}
          className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
        >
          <option value="">All Categories</option>
          {metadata.categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-md bg-[#222222] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F6F2] hover:bg-[#383838]"
        >
          Filter
        </button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-[#E5E0D5] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F8F6F2] text-xs font-semibold uppercase text-[#6B6860]">
              <th className="px-4 py-3">Garment</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EB]">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-[#F8F6F2]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm bg-[#F8F6F2]">
                      <Image
                        src={product.images[0] || "/images/logo.svg"}
                        alt={product.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[#222222]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#6B6860]">{product.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 capitalize text-[#6B6860]">
                  {product.category} / {product.subCategory}
                </td>
                <td className="px-4 py-3 font-semibold text-[#222222]">
                  {formatCurrency(product.price)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`font-semibold ${
                      product.stock <= 5 ? "text-amber-700" : "text-[#292929]"
                    }`}
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 text-xs text-[#292929]">
                    <Star strokeWidth={1.5} className="h-3.5 w-3.5 fill-[#777B5A] text-[#777B5A]" />
                    {product.rating.toFixed(1)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-sm px-2 py-0.5 text-[11px] font-medium ${
                      product.isActive
                        ? "bg-[#777B5A]/15 text-[#4E5238]"
                        : "bg-[#EAE5DC] text-[#6B6860]"
                    }`}
                  >
                    {product.isActive ? "Active" : "Archived"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <Link
                      href={`/admin/products/${product._id}/edit`}
                      className="rounded-md border border-[#E5E0D5] px-2.5 py-1 text-xs font-medium text-[#222222] hover:border-[#222222]"
                    >
                      Edit
                    </Link>
                    <AdminDeleteProductButton
                      productId={product._id}
                      productName={product.name}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={`/admin/products?page=${page - 1}`}
              className="rounded-md border border-[#E5E0D5] bg-white px-3 py-1.5 text-xs font-semibold text-[#222222]"
            >
              Previous
            </Link>
          )}
          <span className="text-xs text-[#6B6860]">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/admin/products?page=${page + 1}`}
              className="rounded-md border border-[#E5E0D5] bg-white px-3 py-1.5 text-xs font-semibold text-[#222222]"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
