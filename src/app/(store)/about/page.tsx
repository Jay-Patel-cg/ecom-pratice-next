export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E0D5] pb-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
          The Label
        </p>
        <h1 className="font-display mt-1 text-4xl font-normal tracking-tight text-[#222222]">
          About THREADLY
        </h1>
      </div>

      <p className="text-base leading-relaxed text-[#6B6860]">
        THREADLY is an independent contemporary apparel studio focused on
        thoughtfully cut essentials, honest natural fibers, and calm neutral
        palettes designed to move effortlessly from morning routines to evening
        conversations.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-2">
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-2">
          <h2 className="font-display text-2xl font-normal text-[#222222]">
            Considered Materials
          </h2>
          <p className="text-sm leading-relaxed text-[#6B6860]">
            From heavyweight combed organic cotton tees and breathable white
            linen shirting to selvedge denim and relaxed knitwear, each piece is
            made to soften and improve with wear.
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-2">
          <h2 className="font-display text-2xl font-normal text-[#222222]">
            Transparent Service
          </h2>
          <p className="text-sm leading-relaxed text-[#6B6860]">
            Convenient Cash on Delivery, clear order tracking, pre-shipment
            cancellations, and 7-day straightforward returns on every order.
          </p>
        </div>
      </div>
    </div>
  );
}
