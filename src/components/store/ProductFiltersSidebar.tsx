"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface CategoryNode {
  category: string;
  subCategories: string[];
  count: number;
}

export function ProductFiltersSidebar({
  categoryTree,
  brands,
}: {
  categoryTree: CategoryNode[];
  brands: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");

  const activeCategory = searchParams.get("category") ?? "";
  const activeSubCategory = searchParams.get("subCategory") ?? "";
  const activeBrand = searchParams.get("brand") ?? "";
  const activeSort = searchParams.get("sort") ?? "newest";

  function applyParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    params.delete("page");
    router.push(`/products?${params.toString()}`);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    applyParams({ search: search.trim() || null });
  }

  function handlePriceApply(e: React.FormEvent) {
    e.preventDefault();
    applyParams({
      minPrice: minPrice.trim() || null,
      maxPrice: maxPrice.trim() || null,
    });
  }

  function clearAll() {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    router.push("/products");
  }

  return (
    <aside className="space-y-6 rounded-lg border border-[#E5E0D5] bg-white p-5">
      <div className="flex items-center justify-between border-b border-[#F4F1EB] pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#222222]">
          <SlidersHorizontal strokeWidth={1.5} className="h-4 w-4 text-[#777B5A]" />
          Filters
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#6B6860] transition-colors hover:text-[#222222]"
        >
          <X strokeWidth={1.5} className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="space-y-2">
        <label
          htmlFor="sidebar-search"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6860]"
        >
          Search
        </label>
        <div className="flex gap-1.5">
          <input
            id="sidebar-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search garments..."
            className="w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1.5 text-sm text-[#292929] placeholder:text-[#8C867B] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search products"
            className="rounded-md bg-[#222222] px-2.5 text-[#F8F6F2] transition-colors hover:bg-[#383838]"
          >
            <Search strokeWidth={1.5} className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* Sort */}
      <div>
        <label
          htmlFor="sidebar-sort"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6860]"
        >
          Sort By
        </label>
        <select
          id="sidebar-sort"
          value={activeSort}
          onChange={(e) => applyParams({ sort: e.target.value })}
          className="mt-2 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
        >
          <option value="newest">Newest Arrivals</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Categories & Subcategories */}
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
          Categories
        </h3>
        <ul className="mt-2.5 space-y-1.5 text-sm">
          <li>
            <button
              type="button"
              onClick={() => applyParams({ category: null, subCategory: null })}
              className={`w-full rounded-md px-2.5 py-1.5 text-left capitalize transition-colors ${
                !activeCategory
                  ? "bg-[#222222] font-medium text-[#F8F6F2]"
                  : "text-[#292929] hover:bg-[#F8F6F2]"
              }`}
            >
              All Collections
            </button>
          </li>
          {categoryTree.map((node) => (
            <li key={node.category} className="space-y-1">
              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  onClick={() =>
                    applyParams({ category: node.category, subCategory: null })
                  }
                  className={`flex-1 rounded-md px-2.5 py-1.5 text-left capitalize transition-colors ${
                    activeCategory === node.category && !activeSubCategory
                      ? "bg-[#222222] font-medium text-[#F8F6F2]"
                      : "text-[#292929] hover:bg-[#F8F6F2]"
                  }`}
                >
                  {node.category} ({node.count})
                </button>
                <Link
                  href={`/categories/${node.category}`}
                  className="px-1.5 text-[11px] font-medium text-[#777B5A] hover:underline"
                >
                  View
                </Link>
              </div>
              <ul className="ml-3 space-y-0.5 border-l border-[#E5E0D5] pl-2.5">
                {node.subCategories.map((sub) => (
                  <li key={sub}>
                    <button
                      type="button"
                      onClick={() =>
                        applyParams({
                          category: node.category,
                          subCategory: sub,
                        })
                      }
                      className={`w-full rounded px-2 py-1 text-left text-xs capitalize transition-colors ${
                        activeCategory === node.category &&
                        activeSubCategory === sub
                          ? "bg-[#777B5A]/15 font-semibold text-[#222222]"
                          : "text-[#6B6860] hover:bg-[#F8F6F2] hover:text-[#222222]"
                      }`}
                    >
                      {sub.replace(/-/g, " ")}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      {/* Brands */}
      <div>
        <label
          htmlFor="sidebar-brand"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6860]"
        >
          Line / Studio
        </label>
        <select
          id="sidebar-brand"
          value={activeBrand}
          onChange={(e) => applyParams({ brand: e.target.value || null })}
          className="mt-2 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3 py-1.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
        >
          <option value="">All Lines</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <form onSubmit={handlePriceApply} className="space-y-2">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6860]">
          Price Range ($)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="min-price" className="sr-only">
              Minimum price
            </label>
            <input
              id="min-price"
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-2.5 py-1.5 text-sm text-[#292929] placeholder:text-[#8C867B] focus:border-[#222222] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="max-price" className="sr-only">
              Maximum price
            </label>
            <input
              id="max-price"
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-2.5 py-1.5 text-sm text-[#292929] placeholder:text-[#8C867B] focus:border-[#222222] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#222222] transition-colors hover:border-[#222222] hover:bg-white"
        >
          Apply Price
        </button>
      </form>
    </aside>
  );
}
