import Link from "next/link";
import { Heart } from "lucide-react";
import { getCurrentUser } from "@/lib/auth-helpers";
import { NavLinks } from "@/components/ui/NavLinks";
import { CartBadge } from "@/components/ui/CartBadge";
import { UserMenu } from "@/components/ui/UserMenu";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { NavbarSearch } from "@/components/ui/NavbarSearch";

export async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D5] bg-[#F8F6F2]/95 backdrop-blur-md">
      <div className="bg-[#222222] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.12em] uppercase text-[#F8F6F2]/90">
        Complimentary Shipping Over $100 &nbsp;&middot;&nbsp; Cash on Delivery
        &nbsp;&middot;&nbsp; 7-Day Returns
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="text-lg font-semibold uppercase tracking-[0.26em] text-[#222222] transition-opacity hover:opacity-75 sm:text-xl"
          >
            THREADLY
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <NavLinks />
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="hidden sm:block">
            <NavbarSearch />
          </div>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md text-[#292929] transition-colors hover:bg-[#EAE5DC]/70 hover:text-[#222222]"
          >
            <Heart strokeWidth={1.5} className="h-[18px] w-[18px]" />
          </Link>

          <CartBadge />

          <div className="hidden sm:block pl-1">
            <UserMenu user={user} />
          </div>

          <MobileMenu user={user} />
        </div>
      </div>
    </header>
  );
}
