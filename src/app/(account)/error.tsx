"use client";

export default function AccountError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-lg border border-[#D8B4B4] bg-[#FDF6F6] p-8 text-center">
      <h2 className="text-lg font-semibold text-[#8B3A3A]">Something went wrong</h2>
      <p className="mt-1 text-sm text-[#9B3B3B]">
        {error.message || "Unable to load your account page."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-md bg-[#222222] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] hover:bg-[#383838]"
      >
        Retry
      </button>
    </div>
  );
}
