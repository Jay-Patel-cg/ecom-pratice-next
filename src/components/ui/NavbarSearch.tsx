"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export function NavbarSearch({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (trimmed) {
      router.push(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search
          strokeWidth={1.5}
          className="pointer-events-none absolute left-3 h-4 w-4 text-[#6B6860]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search garments..."
          aria-label="Search garments"
          className="w-full rounded-md border border-[#E5E0D5] bg-white py-2 pl-9 pr-3 text-sm text-[#292929] placeholder:text-[#8C867B] focus:border-[#222222] focus:outline-none"
        />
      </form>
    );
  }

  return (
    <div className="relative flex items-center">
      {open ? (
        <form
          onSubmit={handleSubmit}
          className="flex items-center rounded-md border border-[#E5E0D5] bg-white px-2.5 py-1 transition-all"
        >
          <Search strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#6B6860]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shirts, denim..."
            aria-label="Search garments"
            className="w-40 bg-transparent px-2 py-0.5 text-sm text-[#292929] placeholder:text-[#8C867B] focus:outline-none lg:w-52"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="p-0.5 text-[#6B6860] hover:text-[#222222]"
          >
            <X strokeWidth={1.5} className="h-4 w-4" />
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Search products"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#292929] transition-colors hover:bg-[#EAE5DC]/70 hover:text-[#222222]"
        >
          <Search strokeWidth={1.5} className="h-[18px] w-[18px]" />
        </button>
      )}
    </div>
  );
}
