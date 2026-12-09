import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded-lg border border-[#E5E0D5] bg-white p-12 text-center">
      <h1 className="font-display text-3xl font-normal text-[#222222]">
        Garment Not Found
      </h1>
      <p className="mt-2 text-sm text-[#6B6860]">
        The piece you are looking for does not exist or is no longer available.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-block rounded-md bg-[#222222] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] transition-colors hover:bg-[#383838]"
      >
        Browse Apparel
      </Link>
    </div>
  );
}
