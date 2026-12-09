export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E0D5] pb-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777B5A]">
          Client Care
        </p>
        <h1 className="font-display mt-1 text-4xl font-normal tracking-tight text-[#222222]">
          Contact Us
        </h1>
      </div>

      <p className="text-sm leading-relaxed text-[#6B6860]">
        Have a question about garment sizing, fabric care, delivery, or an
        existing order? Reach out to our studio team.
      </p>

      <div className="grid grid-cols-1 gap-6 rounded-lg border border-[#E5E0D5] bg-white p-6 sm:grid-cols-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B5A]">
            Client Care Email
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#222222]">
            care@threadly.studio
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B5A]">
            Studio Hours
          </h2>
          <p className="mt-1.5 text-sm text-[#6B6860]">
            Monday – Saturday, 9:00 AM – 6:00 PM
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B5A]">
            Atelier &amp; Dispatch
          </h2>
          <p className="mt-1.5 text-sm text-[#6B6860]">
            420 Mercer Lane, Suite 200, Austin, TX 78701
          </p>
        </div>
      </div>
    </div>
  );
}
