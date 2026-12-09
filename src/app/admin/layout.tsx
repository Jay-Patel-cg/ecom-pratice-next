import Link from "next/link";
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth-helpers";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <div className="flex min-h-screen bg-[#F4F1EB] text-[#292929]">
      {/* Admin Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#222222] text-[#D8D3C8] md:flex">
        <div className="flex h-16 items-center border-b border-[#333333] px-6">
          <Link
            href="/admin"
            className="text-sm font-semibold uppercase tracking-[0.22em] text-[#F8F6F2]"
          >
            THREADLY <span className="text-[#A9AE8D]">STUDIO</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-4 text-sm font-medium">
          <Link
            href="/admin"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#323232] hover:text-[#F8F6F2]"
          >
            <LayoutDashboard strokeWidth={1.5} className="h-4 w-4 text-[#A9AE8D]" />
            Dashboard
          </Link>
          <Link
            href="/admin/orders"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#323232] hover:text-[#F8F6F2]"
          >
            <ShoppingBag strokeWidth={1.5} className="h-4 w-4 text-[#A9AE8D]" />
            Orders
          </Link>
          <Link
            href="/admin/products"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#323232] hover:text-[#F8F6F2]"
          >
            <Package strokeWidth={1.5} className="h-4 w-4 text-[#A9AE8D]" />
            Products
          </Link>
          <Link
            href="/admin/users"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#323232] hover:text-[#F8F6F2]"
          >
            <Users strokeWidth={1.5} className="h-4 w-4 text-[#A9AE8D]" />
            Users
          </Link>
          <Link
            href="/admin/reviews"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#323232] hover:text-[#F8F6F2]"
          >
            <MessageSquare strokeWidth={1.5} className="h-4 w-4 text-[#A9AE8D]" />
            Reviews
          </Link>
        </nav>

        <div className="border-t border-[#333333] p-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md bg-[#323232] px-3 py-2 text-xs font-medium text-[#F8F6F2] transition-colors hover:bg-[#404040]"
          >
            <Store strokeWidth={1.5} className="h-4 w-4 text-[#A9AE8D]" />
            Back to Storefront
          </Link>
        </div>
      </aside>

      {/* Main Admin Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-[#E5E0D5] bg-[#F8F6F2] px-6">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] md:hidden">
              THREADLY STUDIO
            </span>
            <nav className="flex items-center gap-3 text-xs font-medium text-[#6B6860] md:hidden">
              <Link href="/admin">Dashboard</Link>
              <Link href="/admin/orders">Orders</Link>
              <Link href="/admin/products">Products</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-sm bg-[#777B5A]/15 px-2.5 py-1 font-semibold uppercase tracking-[0.1em] text-[#4E5238]">
              ADMIN
            </span>
            <span className="text-[#6B6860] font-medium">{admin.email}</span>
          </div>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
