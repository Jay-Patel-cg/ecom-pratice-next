import Link from "next/link";
import { Heart, Package, User } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireUser("/orders");

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F1EB] text-[#292929]">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <nav className="space-y-1 rounded-lg border border-[#E5E0D5] bg-white p-4">
              <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777B5A]">
                My Account
              </p>
              <Link
                href="/orders"
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-[#292929] transition-colors hover:bg-[#F8F6F2]"
              >
                <Package strokeWidth={1.5} className="h-4 w-4 text-[#6B6860]" />
                My Orders
              </Link>
              <Link
                href="/wishlist"
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-[#292929] transition-colors hover:bg-[#F8F6F2]"
              >
                <Heart strokeWidth={1.5} className="h-4 w-4 text-[#6B6860]" />
                Wishlist
              </Link>
              <Link
                href="/account"
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-[#292929] transition-colors hover:bg-[#F8F6F2]"
              >
                <User strokeWidth={1.5} className="h-4 w-4 text-[#6B6860]" />
                Profile
              </Link>
            </nav>
          </aside>
          <main className="lg:col-span-3">{children}</main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
