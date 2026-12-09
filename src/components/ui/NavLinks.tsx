"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {LINKS.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "relative py-1.5 text-[13px] font-medium tracking-wide transition-colors",
              isActive
                ? "text-[#222222] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#777B5A]"
                : "text-[#6B6860] hover:text-[#222222]"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
