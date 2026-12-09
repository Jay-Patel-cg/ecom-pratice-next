import Link from "next/link";
import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/products"
          className="text-xs font-semibold text-[#777B5A] hover:underline"
        >
          &larr; Back to Garments
        </Link>
        <h1 className="font-display mt-1 text-3xl font-normal text-[#222222]">
          Add New Garment
        </h1>
      </div>
      <ProductForm />
    </div>
  );
}
