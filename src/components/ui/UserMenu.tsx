"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  LogOut,
  Package,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { useCartStore } from "@/lib/stores/cart.store";
import type { SessionUser } from "@/lib/auth-helpers";

export function UserMenu({ user }: { user: SessionUser | null }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const setItems = useCartStore((s) => s.setItems);
  const setAuthenticated = useCartStore((s) => s.setAuthenticated);

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[#292929] transition-colors hover:bg-[#EAE5DC]/70"
        >
          <UserIcon strokeWidth={1.5} className="h-4 w-4" />
          <span>Sign In</span>
        </Link>
        <Link
          href="/register"
          className="rounded-md bg-[#222222] px-3.5 py-1.5 text-[13px] font-medium text-[#F8F6F2] transition-colors hover:bg-[#383838]"
        >
          Join
        </Link>
      </div>
    );
  }

  async function handleLogout() {
    setOpen(false);
    setAuthenticated(false);
    setItems([]);
    await signOut({ redirect: false });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-md border border-[#E5E0D5] bg-white px-3 py-1.5 text-[13px] font-medium text-[#292929] transition-colors hover:border-[#C8C1B4]"
      >
        <UserIcon strokeWidth={1.5} className="h-4 w-4 text-[#777B5A]" />
        <span className="max-w-[110px] truncate">
          {user.name || user.email}
        </span>
        <ChevronDown strokeWidth={1.5} className="h-3.5 w-3.5 text-[#6B6860]" />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-lg border border-[#E5E0D5] bg-white p-1.5 shadow-md z-50"
          onMouseLeave={() => setOpen(false)}
        >
          <div className="border-b border-[#F4F1EB] px-3 py-2">
            <p className="text-xs font-semibold text-[#222222] truncate">
              {user.name}
            </p>
            <p className="text-xs text-[#6B6860] truncate">{user.email}</p>
          </div>

          <Link
            href="/orders"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#292929] transition-colors hover:bg-[#F8F6F2]"
          >
            <Package strokeWidth={1.5} className="h-4 w-4 text-[#6B6860]" />
            My Orders
          </Link>

          <Link
            href="/wishlist"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#292929] transition-colors hover:bg-[#F8F6F2]"
          >
            <Heart strokeWidth={1.5} className="h-4 w-4 text-[#6B6860]" />
            Wishlist
          </Link>

          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#292929] transition-colors hover:bg-[#F8F6F2]"
          >
            <UserIcon strokeWidth={1.5} className="h-4 w-4 text-[#6B6860]" />
            Profile
          </Link>

          {user.role === "ADMIN" && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-[#777B5A] transition-colors hover:bg-[#F8F6F2]"
            >
              <ShieldCheck strokeWidth={1.5} className="h-4 w-4" />
              Admin Studio
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2.5 rounded-md border-t border-[#F4F1EB] px-3 py-2 text-left text-sm text-[#9B3B3B] transition-colors hover:bg-[#FDF6F6]"
          >
            <LogOut strokeWidth={1.5} className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
