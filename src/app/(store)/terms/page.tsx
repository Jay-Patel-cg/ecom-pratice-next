export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E0D5] pb-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
          Policies
        </p>
        <h1 className="font-display mt-1 text-4xl font-normal tracking-tight text-[#222222]">
          Terms &amp; Policies
        </h1>
      </div>

      <div className="space-y-6 rounded-lg border border-[#E5E0D5] bg-white p-6 sm:p-8 text-sm text-[#6B6860] leading-relaxed">
        <section>
          <h2 className="text-base font-semibold text-[#222222]">
            1. Cash on Delivery (COD)
          </h2>
          <p className="mt-1.5">
            All orders are fulfilled via Cash on Delivery. Payment is collected
            upon physical delivery of your garments.
          </p>
        </section>
        <section className="border-t border-[#F4F1EB] pt-5">
          <h2 className="text-base font-semibold text-[#222222]">
            2. Order Cancellation
          </h2>
          <p className="mt-1.5">
            Orders may be cancelled while in Pending or Confirmed status. Once
            dispatched, orders cannot be cancelled prior to delivery.
          </p>
        </section>
        <section className="border-t border-[#F4F1EB] pt-5">
          <h2 className="text-base font-semibold text-[#222222]">
            3. 7-Day Return Policy
          </h2>
          <p className="mt-1.5">
            Delivered garments in unworn condition with original tags are
            eligible for a return request within 7 days of delivery.
          </p>
        </section>
      </div>
    </div>
  );
}
