export default function ProductDetailLoading() {
  return (
    <div className="grid grid-cols-1 gap-8 rounded-lg border border-[#E5E0D5] bg-white p-6 md:grid-cols-2">
      <div className="aspect-[3/4] animate-pulse rounded-md bg-[#EAE5DC]" />
      <div className="space-y-4">
        <div className="h-5 w-32 animate-pulse rounded bg-[#EAE5DC]" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-[#EAE5DC]" />
        <div className="h-8 w-28 animate-pulse rounded bg-[#EAE5DC]" />
        <div className="h-24 w-full animate-pulse rounded bg-[#EAE5DC]" />
      </div>
    </div>
  );
}
