import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFilterMetadata } from "@/lib/services/product.service";

export const revalidate = 60;

export default async function CategoriesPage() {
  const { categoryTree } = await getFilterMetadata();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E0D5] pb-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
          THREADLY Archive
        </p>
        <h1 className="font-display mt-1 text-4xl font-normal text-[#222222]">
          All Collections
        </h1>
        <p className="mt-1 text-sm text-[#6B6860]">
          Explore garments by category or navigate directly to a silhouette.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categoryTree.map((node) => (
          <div
            key={node.category}
            className="flex flex-col justify-between rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-5 transition-colors hover:border-[#777B5A]"
          >
            <div className="flex items-start justify-between gap-2">
              <Link
                href={`/categories/${node.category}`}
                className="font-display text-2xl font-normal capitalize text-[#222222] transition-colors hover:text-[#777B5A]"
              >
                {node.category}
              </Link>
              <span className="rounded-sm bg-[#F8F6F2] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#6B6860]">
                {node.count} pieces
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {node.subCategories.map((sub) => (
                <Link
                  key={sub}
                  href={`/categories/${node.category}/${sub}`}
                  className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1.5 text-xs font-medium capitalize text-[#292929] transition-colors hover:border-[#222222] hover:bg-white"
                >
                  {sub.replace(/-/g, " ")}
                </Link>
              ))}
            </div>

            <Link
              href={`/categories/${node.category}`}
              className="inline-flex items-center gap-1.5 border-t border-[#F4F1EB] pt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#222222] transition-colors hover:text-[#777B5A]"
            >
              Explore {node.category}
              <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
