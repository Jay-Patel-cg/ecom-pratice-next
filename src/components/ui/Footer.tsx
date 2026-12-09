import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#333333] bg-[#222222] text-[#D8D3C8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-3">
            <Link
              href="/"
              className="inline-block text-lg font-semibold uppercase tracking-[0.26em] text-[#F8F6F2]"
            >
              THREADLY
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#A8A296]">
              Thoughtfully constructed wardrobe essentials in organic cotton,
              breathable linen, and enduring silhouettes designed for everyday
              wear.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F2]">
              Collections
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B2A6]">
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  All Apparel
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/tops"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Tops &amp; Shirts
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/outerwear"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Outerwear &amp; Knits
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/bottoms"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Denim &amp; Trousers
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/dresses"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Dresses
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F2]">
              Account
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B2A6]">
              <li>
                <Link
                  href="/orders"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  My Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Saved Items
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F2]">
              The Label
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B2A6]">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  About THREADLY
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Contact &amp; Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-[#F8F6F2]"
                >
                  Shipping, Returns &amp; Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#363636] pt-6 text-xs text-[#8C867B] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} THREADLY. All rights reserved.</p>
          <p className="tracking-wide">
            Crafted for everyday permanence.
          </p>
        </div>
      </div>
    </footer>
  );
}
