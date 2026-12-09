import Link from "next/link";
import { requireUser } from "@/lib/auth-helpers";

export const dynamic = "force-dynamic";

export default async function AccountProfilePage() {
  const user = await requireUser("/account");

  return (
    <div className="rounded-lg border border-[#E5E0D5] bg-white p-6 space-y-6">
      <h1 className="font-display text-3xl font-normal text-[#222222]">
        Profile
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
        <div className="rounded-md border border-[#F4F1EB] bg-[#F8F6F2] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777B5A]">
            Name
          </p>
          <p className="mt-1 font-medium text-[#222222]">
            {user.name || "Customer"}
          </p>
        </div>
        <div className="rounded-md border border-[#F4F1EB] bg-[#F8F6F2] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777B5A]">
            Email
          </p>
          <p className="mt-1 font-medium text-[#222222]">{user.email}</p>
        </div>
        <div className="rounded-md border border-[#F4F1EB] bg-[#F8F6F2] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777B5A]">
            Role
          </p>
          <p className="mt-1 font-medium text-[#222222]">{user.role}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/orders"
          className="rounded-md bg-[#222222] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] transition-colors hover:bg-[#383838]"
        >
          View My Orders
        </Link>
        <Link
          href="/wishlist"
          className="rounded-md border border-[#E5E0D5] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#222222] transition-colors hover:border-[#222222]"
        >
          View Wishlist
        </Link>
      </div>
    </div>
  );
}
