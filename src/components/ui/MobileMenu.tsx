"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, X } from "lucide-react";
import { NavLinks } from "@/components/ui/NavLinks";
import { UserMenu } from "@/components/ui/UserMenu";
import { NavbarSearch } from "@/components/ui/NavbarSearch";
import type { SessionUser } from "@/lib/auth-helpers";

export function MobileMenu({ user }: { user: SessionUser | null }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle navigation menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E0D5] bg-white text-[#292929] transition-colors hover:bg-[#F4F1EB]"
      >
        {open ? (
          <X strokeWidth={1.5} className="h-5 w-5" />
        ) : (
          <Menu strokeWidth={1.5} className="h-5 w-5" />
        )}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full border-b border-[#E5E0D5] bg-[#F8F6F2] px-5 py-5 shadow-sm z-50">
          <div className="mb-4 sm:hidden">
            <NavbarSearch compact />
          </div>

          <nav className="flex flex-col gap-3">
            <NavLinks onNavigate={() => setOpen(false)} />
            <Link
              href="/wishlist"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 py-1 text-[13px] font-medium text-[#6B6860] hover:text-[#222222] sm:hidden"
            >
              <Heart strokeWidth={1.5} className="h-4 w-4" />
              Wishlist
            </Link>
          </nav>

          <div className="mt-5 border-t border-[#E5E0D5] pt-4 sm:hidden">
            <UserMenu user={user} />
          </div>
        </div>
      )}
    </div>
  );
}
