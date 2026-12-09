export default function ProductsLoading() {
  return (
    <div className="space-y-6">
      <div className="h-12 w-48 animate-pulse rounded-md bg-[#EAE5DC]" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="aspect-[3/4] animate-pulse rounded-lg border border-[#E5E0D5] bg-[#EAE5DC]"
          />
        ))}
      </div>
    </div>
  );
}
